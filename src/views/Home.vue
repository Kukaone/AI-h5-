<template>
  <div class="page-container">
    <div class="page-header">
      <van-nav-bar title="智能旅游助手" />
    </div>
    <div class="page-content">
      <van-notice-bar
        left-icon="info-o"
        text="基于AI的智能景点介绍与行程规划系统"
        style="margin-bottom: 16px"
      />
      <div class="card search-card">
        <div class="section-title">规划你的旅程</div>
        <van-field
          is-link
          readonly
          @click="openCityPicker"
          v-model="formdata.city"
          label="目的地"
          placeholder="请选择城市"
          style="background: #f7f8fa; border-radius: 8px; margin-bottom: 12px"
        />
        <van-field
          type="number"
          v-model="formdata.budget"
          label="预算(元)"
          placeholder="请输入预算金额"
          :border="false"
          style="background: #f7f8fa; border-radius: 8px; margin-bottom: 12px"
        />
        <van-field
          type="digit"
          v-model="formdata.days"
          label="天数"
          placeholder="请输入天数"
          :border="false"
          style="background: #f7f8fa; border-radius: 8px; margin-bottom: 12px"
        />
        <van-button type="primary" size="large" round :loading="loading" @click="handleSubmit" block>开始规划</van-button>
      </div>

      <div class="card quick-action">
        <div class="section-title">快捷入口</div>
        <van-grid :gutter="12" :column-num="2">
          <van-grid-item @click="goPage('/chat')">
            <van-icon name="chat-o" />
            <div>AI对话</div>
          </van-grid-item>
          <van-grid-item @click="goPage('/profile')">
            <van-icon name="user-o" />
            <div>我的</div>
          </van-grid-item>
        </van-grid>
      </div>
      <div class="card popular-destination">
        <div class="section-title">热门目的地</div>
        <van-grid :gutter="12" :column-num="4">
          <van-grid-item v-for="(city,index) in popularCity" :key="index" @click="selectCity(city)">
            <div :class="{'active':city === formdata.city}" class="city-tag">{{city}}</div>
          </van-grid-item>
        </van-grid>
      </div>
    </div>
    <van-popup v-model:show="showCityPicker" position="bottom">
      <van-picker
        title="请选择目的地"
        :columns="cityColumns"
        @confirm="handleCityConfirm"
        @cancel="showCityPicker = false"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { showToast } from 'vant';

const router = useRouter();

const formdata = reactive({
  city: "",
  budget: null,
  days: null,
});

//旅游规划表单显示状态
const showCityPicker = ref(false);
//加载状态
const loading = ref(false);

// 打开城市选择器
const openCityPicker = () => {
    console.log(formdata.city);

  showCityPicker.value = true;
};

const allCity = [
  "北京",
  "上海",
  "广州",
  "深圳",
  "成都",
  "重庆",
  "杭州",
  "南京",
  "西安",
  "天津",
  "武汉",
  "长沙",
  "桂林",
  "三亚",
  "丽江",
  "厦门",
  "青岛",
  "大理",
  "张家界",
  "九寨沟",
  "黄山",
  "苏州",
  "昆明",
  "拉萨",
  "香格里拉",
  "呼伦贝尔",
  "威海",
  "烟台",
  "秦皇岛",
  "海口",
  "珠海",
  "大连",
  "沈阳",
  "哈尔滨",
  "长春",
  "乌鲁木齐",
  "兰州",
  "西宁",
  "银川",
  "呼和浩特",
  "太原",
  "郑州",
  "济南",
  "合肥",
  "福州",
  "南昌",
  "贵阳",
  "南宁"
];
const popularCity = allCity.slice(0, 8);

const cityColumns = allCity.map(city => ({text:city,value:city}));
console.log(cityColumns);

// 处理城市选择确认
const selectedCity = ref('');

const handleCityConfirm = ({ selectedOptions }) => {
  formdata.city = selectedOptions[0].text;
  showCityPicker.value = false;
};

// 处理热门目的地点击
const selectCity = (city) => {
  formdata.city = city;
};



const value = ref('');

// 处理表单提交
const handleSubmit = () => {
  // 设置加载状态
  loading.value = true;
  // 表单验证
  if (!formdata.city) {
    showToast('请选择目的地');
    loading.value = false;
    return;
  }
  if (!formdata.budget || formdata.budget <= 0) {
    showToast('请输入有效的预算金额');
    loading.value = false;
    return;
  }
  if (!formdata.days || formdata.days < 1 || formdata.days > 30) {
    showToast('请输入有效的天数');
    loading.value = false;
    return;
  }

  // 校验通过后跳转到详情页面，并通过query参数传递表单数据
  router.push({
    path: '/detail',
    query: {
      city: formdata.city,
      budget: formdata.budget,
      days: formdata.days
    }
  });
};

// 跳转页面
const goPage = (path) => {
  router.push(path);
}

</script>

<style scoped>
/* .page-container {
  height: 100%;
} */

.page-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: #fff;
}

.page-content {
  padding: 16px;
}

.section-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 12px;
}

.search-card {
  margin-bottom: 16px;
}

.card {
  background-color: #fff;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.quick-action{
  margin-bottom: 16px;
}

.popular-destination{
  margin-bottom: 16px;
}

.city-tag{
  padding: 4px 8px;
  border-radius: 4px;
  background-color: #f7f8fa;
  color: #333;
  font-size: 14px;
  cursor: pointer;
  border-radius: 16px;
}

.city-tag.active{
  background-color: #1989fa;
  color: #fff;
}

</style>