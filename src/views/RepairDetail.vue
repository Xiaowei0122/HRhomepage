<template>
  <div class="p-4 max-w-4xl mx-auto">
    <h2 class="text-2xl font-bold text-center mb-6">报修详情</h2>
    <div v-if="!order" class="text-center text-gray-500">未找到该工单</div>
    <div v-else>
      <div class="bg-white rounded p-6 mb-4">
        <p><span class="font-semibold">工单号:</span> {{ order.id }}</p>
        <p><span class="font-semibold">创建时间:</span> {{ order.createTime }}</p>
        <p><span class="font-semibold">报修单位:</span> {{ order.repairUnit }}</p>
        <p><span class="font-semibold">报修日期:</span> {{ order.repairDate }}</p>
        <p><span class="font-semibold">基本情况:</span> {{ order.description }}</p>
        <p><span class="font-semibold">联系人:</span> {{ order.contactPerson }}</p>
        <p><span class="font-semibold">地址:</span> {{ order.userAddress }}</p>
        <p><span class="font-semibold">期望上门:</span> {{ order.expectedArrivalTime }}</p>
        <p><span class="font-semibold">紧急程度:</span> {{ emergencyText(order.emergencyLevel) }}</p>
        <p><span class="font-semibold">当前状态:</span> <span :class="statusClass(order.status)">{{ order.status }}</span></p>
      </div>

      <div v-if="order.images && order.images.length" class="bg-white p-6 rounded mb-4">
        <h3 class="font-semibold mb-2">报修图片</h3>
        <div class="flex gap-2 flex-wrap">
          <img v-for="(img,i) in order.images" :key="i" :src="img" class="w-24 h-24 object-cover rounded" />
        </div>
      </div>

      <div class="bg-white p-6 rounded mb-4">
        <h3 class="font-semibold mb-2">处理进度</h3>
        <div class="relative pl-4">
          <div class="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-300"></div>
          <div v-for="(p,i) in order.progress" :key="i" class="mb-6 relative">
            <div :class="['absolute -left-2.5 top-0 w-5 h-5 rounded-full border-2 border-white', i===order.progress.length-1 ? 'bg-blue-500' : 'bg-gray-400']"></div>
            <p class="ml-4 font-semibold">{{ p.time }} - {{ p.info }}</p>
            <p class="ml-4 text-sm text-gray-600">{{ p.status }}</p>
          </div>
        </div>
      </div>

      <div v-if="isEngineerView && isEngineer" class="space-y-3">
        <button v-if="canTake" @click="take" class="w-full bg-green-600 text-white py-2 rounded">接单</button>
        <button @click="transfer" class="w-full bg-yellow-600 text-white py-2 rounded">转单（模拟）</button>
        <button @click="doUpdateProgress" class="w-full bg-blue-600 text-white py-2 rounded">更新进度</button>
        <button @click="doComplete" class="w-full bg-purple-600 text-white py-2 rounded">完成工单</button>
      </div>
    </div>
  </div>
</template>

<script>
import { onMounted, ref, computed } from 'vue';
import store from '../store';
import { useRoute } from 'vue-router';

export default {
  setup(){
    const route = useRoute();
    const id = route.params.id;
    const order = ref(null);
    const isEngineer = computed(()=> store.state.currentRole === 'engineer');
    const isEngineerView = true;

    function load() {
      order.value = store.getOrderById(id);
    }

    function emergencyText(level){
      switch(level){
        case 'low': return '一般';
        case 'medium': return '紧急';
        case 'high': return '非常紧急';
        default: return '';
      }
    }

    function statusClass(s){
      switch(s){
        case '待处理': return 'text-yellow-600 font-bold';
        case '待接单': return 'text-red-600 font-bold';
        case '处理中': return 'text-blue-600 font-bold';
        case '已完成': return 'text-green-600 font-bold';
        default: return 'text-gray-600';
      }
    }

    const canTake = computed(()=> order.value && order.value.status === '待接单' && order.value.serviceInfo.engineer === '待填写');

    function take(){
      const res = store.takeOrder(id, store.state.currentUser || '工程师');
      if (res.ok) {
        alert('接单成功');
        load();
      } else alert(res.message || '接单失败');
    }
    function transfer(){ alert('转单功能待实现（模拟）'); }
    function doUpdateProgress(){
      const info = prompt('请输入新的进度信息：');
      if (info) {
        store.updateProgress(id, info);
        alert('已更新进度');
        load();
      }
    }
    function doComplete(){
      if (confirm('确定要完成工单吗？')) {
        store.completeOrder(id);
        alert('工单已完成');
        load();
      }
    }

    onMounted(load);
    return { order, emergencyText, statusClass, isEngineer, canTake, take, transfer, doUpdateProgress, doComplete, isEngineerView };
  }
};
</script>
