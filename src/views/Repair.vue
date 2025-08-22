<template>
  <div class="p-4 max-w-3xl mx-auto">
    <h2 class="text-2xl font-bold text-center mb-6">一键报修</h2>
    <div class="bg-white rounded-lg shadow p-6">
      <div class="mb-4">
        <label class="block mb-2">报修单位</label>
        <input v-model="form.repairUnit" class="w-full border rounded px-3 py-2"/>
      </div>
      <div class="mb-4">
        <label class="block mb-2">报修日期</label>
        <input v-model="form.repairDate" type="date" class="w-full border rounded px-3 py-2"/>
      </div>
      <div class="mb-4">
        <label class="block mb-2">基本情况</label>
        <textarea v-model="form.description" rows="4" class="w-full border rounded px-3 py-2"></textarea>
      </div>
      <div class="mb-4">
        <label class="block mb-2">上传图片</label>
        <input @change="onFiles" type="file" multiple accept="image/*"/>
        <div class="mt-2 flex gap-2 flex-wrap">
          <div v-for="(p,i) in previews" :key="i" class="w-24 h-24 rounded overflow-hidden relative">
            <img :src="p" class="w-full h-full object-cover"/>
            <button @click="removePreview(i)" class="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 text-xs">x</button>
          </div>
        </div>
      </div>
      <div class="mb-4">
        <label class="block mb-2">联系人</label>
        <input v-model="form.contactPerson" class="w-full border rounded px-3 py-2"/>
      </div>
      <div class="mb-4">
        <label class="block mb-2">用户地址</label>
        <input v-model="form.userAddress" class="w-full border rounded px-3 py-2"/>
      </div>
      <div class="mb-4">
        <label class="block mb-2">期望上门时间</label>
        <select v-model="form.expectedArrivalTime" class="w-full border rounded px-3 py-2">
          <option>尽快</option>
          <option>1小时内</option>
          <option>2小时内</option>
          <option>3小时内</option>
        </select>
      </div>
      <div class="mb-6">
        <label class="block mb-2">紧急程度</label>
        <select v-model="form.emergencyLevel" class="w-full border rounded px-3 py-2">
          <option value="low">一般</option>
          <option value="medium">紧急</option>
          <option value="high">非常紧急</option>
        </select>
      </div>
      <button @click="submit" class="w-full bg-blue-600 text-white py-3 rounded">提交报修</button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import store from '../store';
import { useRouter } from 'vue-router';

export default {
  setup(){
    const router = useRouter();
    const form = ref({
      repairUnit: '',
      repairDate: '',
      description: '',
      contactPerson: '',
      userAddress: '',
      expectedArrivalTime: '尽快',
      emergencyLevel: 'low'
    });
    const previews = ref([]);
    const files = ref([]);

    onMounted(()=>{
      const t = new Date();
      form.value.repairDate = `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
    });

    function onFiles(e){
      const f = Array.from(e.target.files || []);
      files.value = f;
      previews.value = [];
      f.forEach(file=>{
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (ev) => previews.value.push(ev.target.result);
          reader.readAsDataURL(file);
        }
      });
    }
    function removePreview(i){
      previews.value.splice(i,1);
      files.value.splice(i,1);
    }

    async function submit(){
      if (!form.value.repairUnit || !form.value.description || !form.value.contactPerson || !form.value.userAddress) {
        alert('请填写所有必填项');
        return;
      }
      const res = store.submitRepair({
        ...form.value,
        images: previews.value
      });
      if (res.ok) {
        alert('提交成功，工单号：' + res.id);
        router.push('/my-repairs');
      } else {
        alert(res.message || '提交失败');
      }
    }

    return { form, onFiles, previews, removePreview, submit };
  }
};
</script>
