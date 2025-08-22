<template>
  <div class="p-4 max-w-3xl mx-auto">
    <h2 class="text-2xl font-bold text-center mb-6">我的报修</h2>
    <div v-if="orders.length===0" class="text-center text-gray-500">暂无报修记录</div>
    <div class="space-y-4">
      <div v-for="o in orders" :key="o.id" class="bg-white p-4 rounded shadow flex justify-between items-start">
        <div>
          <p class="font-semibold">工单号: {{ o.id }}</p>
          <p class="text-sm text-gray-600">报修单位: {{ o.repairUnit }}</p>
          <p class="text-sm text-gray-600">创建时间: {{ o.createTime }}</p>
          <p class="text-sm">状态: <span :class="statusClass(o.status)">{{ o.status }}</span></p>
        </div>
        <div>
          <router-link :to="`/repairs/${o.id}`" class="bg-blue-500 text-white px-3 py-1 rounded">查看详情</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import store from '../store';
import { computed } from 'vue';

export default {
  setup(){
    const orders = computed(()=> store.getUserOrders(store.state.currentUser));
    function statusClass(status){
      switch(status){
        case '待处理': return 'text-yellow-600 font-bold';
        case '待接单': return 'text-red-600 font-bold';
        case '处理中': return 'text-blue-600 font-bold';
        case '已完成': return 'text-green-600 font-bold';
        default: return 'text-gray-600';
      }
    }
    return { orders, statusClass };
  }
};
</script>
