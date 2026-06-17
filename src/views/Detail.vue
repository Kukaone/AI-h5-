<template>
  <div class="page-contanier">
    <div class="page-header">
      <van-nav-bar fixed left-text="返回" left-arrow @click="onBack" :title="`${formdata.city}行程详情`" />

    </div>
    <div class="page-content">
      <div v-if="isloading" class="loading-content">
        <van-loading type="spinner" size="48px">正在生成旅游规划</van-loading>
      </div>
      <div v-else-if="errorMsg">
        <van-empty type="spinner" size="48px" :description="errorMsg">
            <van-button type="primary" @click="fetchTripData">重试</van-button>
        </van-empty>
      </div>
      <template v-else-if="tripData && tripData.success">
        <div class="card overview-card">
            <div class="trip-header">
                <h2>{{tripData.city}}·{{tripData.days}}天</h2>
                <div class="trip-budget">预算: {{tripData.totalBudget}}</div>
            </div>
        </div>
        <van-collapse v-model="activeDays" class="trip-collapse">
            <van-collapse-item v-for="day in tripData.dailyItinerary" :key="day.day" :title="`第${day.day}天`" :name="day.days">
                <div class="day-schedule">
                    <div  class="schedule-section">
                        <div class="section-label morning">上午</div>
                        <SpotItem :data="day.morning" />
                    </div>
                    <div  class="schedule-section">
                        <div class="section-label afternoon">下午</div>
                        <SpotItem :data="day.afternoon" />
                    </div>
                    <div  class="schedule-section">
                        <div class="section-label evening">夜晚</div>
                        <SpotItem :data="day.evening" />
                    </div>
                </div>
            </van-collapse-item>
        </van-collapse>
        <div class="card budget-card">
            <div class="section-title">预算详情</div>
            <BudgetTable :data="tripData.budgetDetail" :total="tripData.totalBudget" />
        </div>
        <div class="card tips-card" v-if="tripData.tips && tripData.tips.length">

            <div class="section-title">温馨提示</div>
            <ul class="tips-list">
                <li v-for="(tip,index) in tripData.tips" :key="index">{{tip}}</li>
            </ul>
        </div>
        <div class="card warnings-card" v-if="tripData.warnings && tripData.warnings.length">
            <div class="section-title">注意事项</div>
            <ul class="warning-list">
                <li v-for="(warning,index) in tripData.warnings" :key="index">{{warning}}</li>
            </ul>
        </div>
      </template>
    </div>
    <div class="detail-footer" v-if="tripData && tripData.success !== false">

        <van-button class="primary-button" type="primary" size="large" round @click="goToChat">咨询助手</van-button>
    </div>
  </div>
</template>
<script setup>
import { ref,onMounted, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { post } from '@/utils/request'
import SpotItem from '@/components/SpotItem.vue'
import BudgetTable from '@/components/BudgetTable.vue'



const isloading = ref(true)

const router = useRouter();
const route = useRoute();

const tripData = ref(null);
const errorMsg = ref('');
const activeDays = ref([]);


// 表单数据
const formdata = reactive({
    city:'',
    budget:null,
    days:null,
})

const onBack = () => {
  router.back()
}

const goToChat = () => {
  router.push({
    path:'/chat',
    query:{
      scene:'detail',
      city:formdata.city,
    }
  })
}


// 获取行程数据

const fetchTripData = async () => {
    const res = await post('recommend',formdata)
    console.log(res);

    isloading.value = false
    if(res && res.success != false){
      tripData.value = res
    }else{
      errorMsg.value = res.error
    }


}

onMounted(()=>{

  formdata.city = route.params.city || route.query.city
  formdata.budget = route.params.budget || route.query.budget
  formdata.days = route.params.days || route.query.days

  if (!formdata.city || !formdata.budget || !formdata.days) {
    showToast('请填写完整行程信息');
    router.back()
    return
  }else{
    fetchTripData()
  }

  console.log('参数:', route.params, route.query)
})

</script>
<style scoped>
.page-header {
  height: 46px;
}
.overview-card {
  margin-bottom: 16px;
}

.trip-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.trip-header h2 {
  font-size: 20px;
  color: #323233;
  margin: 0;
}

.trip-budget {
  font-size: 16px;
  color: #ee0a24;
  font-weight: 600;
}

.trip-collapse {
  margin-bottom: 16px;
}

.day-schedule {
  padding: 8px 0;
}

.schedule-section {
  margin-bottom: 16px;
}

.schedule-section:last-child {
  margin-bottom: 0;
}

.section-label {
  font-size: 14px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin-bottom: 8px;
}

.section-label.morning {
  background: #fff7e6;
  color: #fa8c16;
}

.section-label.afternoon {
  background: #e6f7ff;
  color: #1890ff;
}

.section-label.evening {
  background: #f6ffed;
  color: #52c41a;
}

.budget-card,
.tips-card,
.warnings-card {
  margin-bottom: 16px;
}

.tips-list,
.warnings-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tips-list li,
.warnings-list li {
  padding: 8px 0;
  color: #666;
  font-size: 14px;
  border-bottom: 1px solid #f5f5f5;
}

.tips-list li:last-child,
.warnings-list li:last-child {
  border-bottom: none;
}

.detail-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  max-width: 750px;
  margin: 0 auto;
}

.error-card {
  text-align: center;
  padding: 40px 16px;
}

.page-content {
  padding: 16px;
  padding-bottom: 80px;
}

.loading-content {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
}
</style>