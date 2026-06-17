<template>
  <div class="page-container chat-page">
     <div class="page-header">
       <van-nav-bar fixed left-arrow left-text="返回" title="AI旅游助手" @click-left="onBack"/>
     </div>
     <div class="chat-container" ref="chatContainer">

       <div v-if="messages.length === 0" class="chat-empty">
         <van-empty description="开始和AI助手对话" />
         <div class="quick-questions">
           <div class="quick-title">常见问题</div>
           <van-tag @click="handleClickTag(q)" v-for="q in quickQuestions" :key="q" size="large" class="quick-tag">{{ q }}</van-tag>
         </div>
       </div>
       <div v-else class="message-list">
         <ChatBubble v-for="msg in messages" :key="msg.id" :message="msg" />
         <div class="loading-indicator" v-if="isStreaming">
           <van-loading type="spinner" size = '20px'/>
           <span>AI 正在思考中</span>
         </div>
       </div>
     </div>
     <div class="chat-input-area">
       <van-field v-model="inputMessage" :disabeled="isStreaming"  placeholder="请输入您的问题..." @keyup.enter="sendMessage">
        <template #button>
          <van-button type="primary" size="small" :disabled="!inputMessage.trim()" @click="sendMessage">发送</van-button>
        </template>
       </van-field>
     </div>
  </div>
</template>
<script setup>
import { useRouter,useRoute } from 'vue-router'
import { ref,reactive,onMounted } from 'vue'

import {fetchStream} from '@/utils/request'
import { showToast } from 'vant';
import ChatBubble from '@/components/ChatBubble.vue'

const chatContainer = ref(null);
const router = useRouter();
const route = useRoute();

// 会话数据
const messages = ref([]);

const quickQuestions = ref([
  '北京有哪些必去的景点？',
  '上海美食推荐',
  '成都三日游攻略',
  '如何选择旅行保险？'
]);
const inputMessage = ref('');

// 流式输出时保持滚动到底部
const scrollToBottom = () => {
  if(chatContainer.value){
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
  }
}


const onBack = () => {
  router.back();
}

// 处理快捷问题点击
const handleClickTag = (question) => {
  inputMessage.value = question;
  sendMessage();
}

const sendMessage = () => {

  // 添加用户消息
    const msg =  inputMessage.value.trim();
    if(isStreaming.value || !msg){
      return
    }
    addUserMessage(msg);
    inputMessage.value = '';

    // 发送请求获取AI响应
    fetchAPIResponse(msg);
}
// 获取AI响应
const fetchAPIResponse = (usermsg) => {
    isStreaming.value = true;

    messages.value.push({
      id: Date.now() + 1,
      role:'ai',
      content: '',
      timestamp: new Date().toISOString()
    })
    let fullResponse = '';

    fetchStream('chat',{message:usermsg},(chunk)=>{
      fullResponse += chunk;
      // 更新AI助手回复
      const lastMsg =  messages.value[messages.value.length - 1];
      //分片处理逻辑
      if(lastMsg && lastMsg.role === 'ai'){
        lastMsg.content = fullResponse;

      }
      scrollToBottom()
    },()=>{
      // AI返回完成
      isStreaming.value = false;
      console.log(messages,'ai回复的消息');
      scrollToBottom()
    },(errMsg)=>{
      const lastMsg =  messages.value[messages.value.length - 1];

      if(lastMsg && lastMsg.role === 'ai'){
        lastMsg.content = '抱歉，AI发生错误:' + errMsg;
      }

      isStreaming.value = false;

      showToast('AI回复失败!');
      scrollToBottom();
    })
}
//AI助手回复状态
const isStreaming = ref(false)

//用户发送消息
const addUserMessage = (content) => {
  messages.value.push({
    id: Date.now(),
    role:'user',
    content: content,
    timestamp: new Date().toISOString()
  })
}

onMounted(() => {
  if(route.query.scene == 'detail' && route.query.city){
    inputMessage.value = "我在" + route.query.city + "的旅游推荐景点";
  }
})
</script>
<style scoped>
.page-header{
  height: 46px;
}
.chat-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  /* padding-bottom: 50px; */
  padding: 0px !important;
}

.chat-container {
  height: 650px;
  overflow-y: auto;
  padding: 16px;
  padding-bottom: 60px;
}

.chat-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.quick-questions {
  margin-top: 32px;
  text-align: center;
}

.quick-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 16px;
}

.quick-tag {
  margin: 8px;
  cursor: pointer;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.streaming-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  color: #999;
  font-size: 14px;
}

.chat-input-area {
  position: fixed;
  bottom: 50px;
  left: 0;
  right: 0;
  background: #fff;
  padding: 8px 16px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  max-width: 750px;
  margin: 0 auto;
}

.chat-input-area :deep(.van-field) {
  background: #f7f8fa;
  border-radius: 20px;
  padding: 8px 16px;
}

.message-item {
  display: flex;
  margin-bottom: 12px;
}

.message-item.user-message {
  justify-content: flex-end;
}

.message-item.ai-message {
  justify-content: flex-start;
}

.message-content {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 16px;
  font-size: 14px;
  line-height: 1.6;
  word-break: break-word;
}

.user-message .message-content {
  background-color: #1989fa;
  color: #fff;
  border-bottom-right-radius: 4px;
}

.ai-message .message-content {
  background-color: #f0f0f0;
  color: #333;
  border-bottom-left-radius: 4px;
}
</style>