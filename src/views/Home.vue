<template>
  <div class="flex-1 flex flex-col justify-center items-center p-4">
    <div class="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
      <h2 class="text-3xl font-bold text-center mb-6">欢迎回来，<span class="text-blue-600">{{ user }}</span>！</h2>
      <div class="grid grid-cols-2 gap-4">
        <button @click="to('/repair')" class="p-4 bg-blue-100 rounded"> <i class="fas fa-wrench text-3xl"></i><div>一键报修</div></button>
        <button @click="to('/my-repairs')" class="p-4 bg-green-100 rounded"> <i class="fas fa-clipboard-list text-3xl"></i><div>{{ myRepairsLabel }}</div></button>
        <button v-if="isSpecial" @click="to('/engineer-schedule')" class="p-4 bg-purple-100 rounded"> <i class="fas fa-calendar-alt text-3xl"></i><div>工程师期排</div></button>
        <button @click="to('/complaint')" class="p-4 bg-red-100 rounded"> <i class="fas fa-exclamation-triangle text-3xl"></i><div>投诉建议</div></button>
        <button @click="to('/contact')" class="p-4 bg-yellow-100 rounded"> <i class="fas fa-headset text-3xl"></i><div>联系我们</div></button>
        <button v-if="isEngineer" @click="to('/all-orders')" class="p-4 bg-indigo-100 rounded"> <i class="fas fa-tasks text-3xl"></i><div>所有工单</div></button>
        <button v-if="(isSpecial || isEngineer)" @click="to('/products')" class="p-4 bg-pink-100 rounded"> <i class="fas fa-tags text-3xl"></i><div>常用商品报价</div></button>
      </div>
    </div>
  </div>
</template>

<script>
import store from '../store';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

export default {
  setup() {
    const router = useRouter();
    const user = store.state.currentUser;
    const isSpecial = computed(()=> store.state.currentRole === 'special');
    const isEngineer = computed(()=> store.state.currentRole === 'engineer');
    const myRepairsLabel = computed(()=> store.state.currentRole === 'engineer' ? '我的工单' : '我的报修');
    function to(path){ router.push(path); }

    return { user, isSpecial, isEngineer, myRepairsLabel, to };
  }
};
</script>
