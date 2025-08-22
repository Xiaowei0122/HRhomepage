<template>
  <div class="p-4 max-w-5xl mx-auto">
    <h2 class="text-2xl font-bold text-center mb-6">常用商品报价</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div v-for="p in products" :key="p.id" class="bg-white rounded p-4 flex flex-col items-center">
        <img :src="p.image" class="w-full h-48 object-cover rounded mb-4"/>
        <p class="font-semibold">{{ p.name }}</p>
        <p class="text-sm text-gray-600 text-center mb-4">{{ p.description }}</p>
        <router-link :to="`/products/${p.id}`" class="bg-blue-500 text-white px-3 py-1 rounded">查看详情</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import store from '../store';
export default {
  setup(){
    const products = store.state.mockProducts;
    return { products };
  }
};
</script>
