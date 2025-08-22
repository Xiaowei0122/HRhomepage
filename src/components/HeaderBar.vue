<template>
  <header class="bg-blue-600 text-white p-4 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <button @click="back" class="text-2xl"><i class="fas fa-arrow-left"></i></button>
      <h1 class="text-xl font-bold">{{ title }}</h1>
    </div>
    <div class="flex items-center gap-3">
      <span class="hidden sm:inline">当前用户: <strong class="ml-2">{{ user }}</strong></span>
      <button @click="goHome" class="text-white text-2xl"><i class="fas fa-home"></i></button>
      <button @click="$emit('logout')" class="ml-2 bg-gray-300 text-gray-800 px-3 py-1 rounded">退出</button>
    </div>
  </header>
</template>

<script>
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import store from '../store';

export default {
  setup() {
    const router = useRouter();
    const route = useRoute();
    const title = ref('');
    const user = store.state.currentUser;

    function updateTitle() {
      switch (route.path) {
        case '/repair': title.value = '一键报修'; break;
        case '/my-repairs': title.value = store.state.currentRole === 'engineer' ? '我的工单' : '我的报修'; break;
        case '/engineer-schedule': title.value = '工程师期排'; break;
        case '/complaint': title.value = '投诉建议'; break;
        case '/contact': title.value = '联系我们'; break;
        case '/all-orders': title.value = '所有工单'; break;
        case '/products': title.value = '常用商品报价'; break;
        default:
          if (route.path.startsWith('/repairs/')) title.value = '报修详情';
          else if (route.path.startsWith('/products/')) title.value = '商品详情';
          else title.value = '售后报修系统';
      }
    }

    watch(()=>route.path, updateTitle, { immediate: true });

    function goHome() { router.push('/home'); }
    function back() { router.back(); }

    return { title, goHome, back, user };
  }
};
</script>
