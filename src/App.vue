<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const active = ref(route.path)

const tabItems = [
  { name: '首页', icon: 'home-o', path: '/' },
  { name: '对话', icon: 'chat-o', path: '/chat' },
  { name: '我的', icon: 'user-o', path: '/profile' }
]

const onChange = (path) => {
  active.value = path
  router.push(path)
}

// 监听路由变化，保持active和当前路径一致
watch(() => route.path, (newPath) => {
  active.value = newPath
}, { immediate: true })
</script>

<template>
  <div class="app-container">
    <div class="content-container">
      <router-view></router-view>
    </div>
    <van-tabbar v-if="['Home','Chat','Profile'].includes(route.name)" v-model="active" active-color="#1989fa" @change="onChange">
      <van-tabbar-item v-for="item in tabItems" :key="item.path" :icon="item.icon" :name="item.path">
        {{ item.name }}
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  max-height: 100vh;
  overflow: hidden;
  position: relative;
  background-color: #d5d5d555;
}

.content-container {
  overflow-y: auto;
  justify-content: center;
  box-sizing: border-box;
}
</style>