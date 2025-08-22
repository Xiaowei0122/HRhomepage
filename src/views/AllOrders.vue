<template>
  <div class="p-4 max-w-4xl mx-auto">
    <h2 class="text-2xl font-bold text-center mb-6">所有工单</h2>
    <div v-if="pending.length===0" class="text-center text-gray-500">暂无待接单工单</div>
    <div class="space-y-4">
      <div v-for="o in pending" :key="o.id" class="bg-white p-4 rounded shadow flex justify-between">
        <div>
          <p class="font-semibold">工单号: {{ o.id }}</p>
          <p class="text-sm">报修单位: {{ o.repairUnit }}</p>
          <p class="text-sm">创建时间: {{ o.createTime }}</p>
          <p class="text-sm">状态: <span class="text-red-600 font-bold">{{ o.status }}</span></p>
          <p class="text-sm">紧急程度: <span class="text-red-600 font-bold">{{ emergencyText(o.emergencyLevel) }}</span></p>
        </div>
        <router-link :to="`/repairs/${o.id}`" class="bg-blue-500 text-white px-3 py-1 rounded">查看详情</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import store from '../store';
import { computed } from 'vue';

export default {
  setup(){
    const pending = computed(()=> store.state.mockOrders.filter(o=>o.status==='待接单'));
    function emergencyText(level){ if(level==='low') return '一般'; if(level==='medium') return '一般(紧急)'; return '非常紧急'; }
    return { pending, emergencyText };
  }
};
</script>
