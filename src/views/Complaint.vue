<template>
  <div class="p-4 max-w-3xl mx-auto">
    <h2 class="text-2xl font-bold text-center mb-6">投诉建议</h2>
    <div class="bg-white p-6 rounded mb-4">
      <h3 class="font-semibold mb-2">一键投诉</h3>
      <div class="mb-4">
        <label class="mb-2 block">投诉类型</label>
        <select v-model="type" class="w-full border rounded px-3 py-2">
          <option value="service">服务质量</option>
          <option value="engineer">工程师态度</option>
          <option value="other">其他</option>
        </select>
      </div>
      <div class="mb-4">
        <label class="mb-2 block">投诉/建议内容</label>
        <textarea v-model="desc" rows="6" class="w-full border rounded px-3 py-2"></textarea>
      </div>
      <button @click="submit" class="w-full bg-red-600 text-white py-3 rounded">提交投诉/建议</button>
    </div>

    <div class="bg-white p-6 rounded">
      <h3 class="font-semibold mb-2">我的投诉</h3>
      <div v-if="complaints.length===0" class="text-center text-gray-500">暂无投诉/建议记录</div>
      <div class="space-y-4">
        <div v-for="c in complaints" :key="c.id" class="bg-gray-50 p-4 rounded border">
          <p class="font-semibold">投诉类型: {{ typeText(c.type) }}</p>
          <p class="text-sm">提交时间: {{ c.submitTime }}</p>
          <p class="text-sm">状态: <span class="font-bold">{{ c.status }}</span></p>
          <p class="text-sm mt-2">{{ c.description }}</p>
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
    const type = ref('service');
    const desc = ref('');
    const complaints = computed(()=> store.state.mockComplaints.filter(c => c.username === store.state.currentUser));

    function submit(){
      if (!desc.value) { alert('请输入内容'); return; }
      store.submitComplaint({ type: type.value, description: desc.value });
      alert('提交成功');
      desc.value = '';
    }

    function typeText(t){
      switch(t){ case 'service': return '服务质量'; case 'engineer': return '工程师态度'; default: return '其他'; }
    }

    return { type, desc, submit, complaints, typeText };
  }
};
</script>
