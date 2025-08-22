<template>
  <div class="p-4 max-w-4xl mx-auto">
    <h2 class="text-2xl font-bold text-center mb-6">工程师排班与工单</h2>
    <div class="bg-white p-6 rounded mb-4">
      <h3 class="font-semibold mb-2">选择工程师</h3>
      <select v-model="selected" class="w-full border rounded px-3 py-2">
        <option value="">请选择工程师</option>
        <option value="engineer1">工程师A</option>
        <option value="engineer2">工程师B</option>
        <option value="engineer3">工程师C</option>
      </select>
      <button @click="view" class="mt-3 bg-blue-600 text-white px-4 py-2 rounded">查看排班/工单</button>
    </div>

    <div v-if="show" class="bg-white p-6 rounded">
      <div class="flex gap-3 justify-center mb-4">
        <button :class="tab==='schedule' ? activeClass : defaultClass" @click="tab='schedule'">排班表</button>
        <button :class="tab==='orders' ? activeClass : defaultClass" @click="tab='orders'">工单列表</button>
      </div>

      <div v-if="tab==='schedule'">
        <h3 class="font-semibold mb-2">{{ name }} 周排班</h3>
        <div class="overflow-x-auto">
          <table class="min-w-full border">
            <thead>
              <tr>
                <th class="px-4 py-2 border">时间/日期</th>
                <th class="px-4 py-2 border">周一</th>
                <th class="px-4 py-2 border">周二</th>
                <th class="px-4 py-2 border">周三</th>
                <th class="px-4 py-2 border">周四</th>
                <th class="px-4 py-2 border">周五</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="px-4 py-2 border">09:00-12:00</td>
                <td class="px-4 py-2 border bg-red-100">工单#1</td>
                <td class="px-4 py-2 border bg-green-100">空闲</td>
                <td class="px-4 py-2 border bg-red-100">工单#2</td>
                <td class="px-4 py-2 border bg-green-100">空闲</td>
                <td class="px-4 py-2 border bg-red-100">工单#3</td>
              </tr>
              <tr>
                <td class="px-4 py-2 border">14:00-18:00</td>
                <td class="px-4 py-2 border bg-green-100">空闲</td>
                <td class="px-4 py-2 border bg-red-100">工单#4</td>
                <td class="px-4 py-2 border bg-green-100">空闲</td>
                <td class="px-4 py-2 border bg-red-100">工单#5</td>
                <td class="px-4 py-2 border bg-green-100">空闲</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-if="tab==='orders'">
        <h3 class="font-semibold mb-2">{{ name }} 工单列表</h3>
        <div v-if="engineerOrders.length===0" class="text-center text-gray-500">暂无工单</div>
        <div class="space-y-4">
          <div v-for="o in engineerOrders" :key="o.id" class="bg-gray-50 p-4 rounded border">
            <p class="font-semibold">工单号: {{ o.id }}</p>
            <p class="text-sm">{{ o.createTime }} - {{ o.repairUnit }} - {{ o.description.substring(0,30) }}...</p>
            <router-link :to="`/repairs/${o.id}`" class="mt-2 inline-block bg-blue-500 text-white px-3 py-1 rounded">查看详情</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import store from '../store';

export default {
  setup(){
    const selected = ref('');
    const show = ref(false);
    const tab = ref('schedule');

    function view(){
      if (!selected.value) { alert('请选择工程师'); return; }
      show.value = true;
      tab.value = 'schedule';
    }
    function getEngineerName(id){
      switch(id){
        case 'engineer1': return '工程师A';
        case 'engineer2': return '工程师B';
        case 'engineer3': return '工程师C';
        default: return '';
      }
    }

    const name = computed(()=> getEngineerName(selected.value));
    const engineerOrders = computed(()=> store.state.mockOrders.filter(o => o.serviceInfo.engineer === name.value));

    const activeClass = 'px-4 py-2 rounded bg-blue-500 text-white';
    const defaultClass = 'px-4 py-2 rounded border text-blue-500';

    return { selected, show, view, tab, name, engineerOrders, activeClass, defaultClass };
  }
};
</script>
