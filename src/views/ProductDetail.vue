<template>
  <div class="p-4 max-w-4xl mx-auto">
    <h2 class="text-2xl font-bold text-center mb-6">商品详情</h2>
    <div v-if="!product" class="text-center text-gray-500">未找到商品</div>
    <div v-else class="bg-white p-6 rounded">
      <div class="flex flex-col sm:flex-row items-center gap-4">
        <img :src="product.image" class="w-32 h-32 object-cover rounded" />
        <div>
          <p class="text-xl font-semibold">{{ product.name }}</p>
          <p class="text-gray-600">{{ product.description }}</p>
        </div>
      </div>

      <h3 class="mt-6 font-semibold">近期3个月成本价格趋势</h3>
      <div ref="chartRef" class="w-full h-64 mt-2"></div>
    </div>
  </div>
</template>

<script>
import { onMounted, ref } from 'vue';
import store from '../store';

export default {
  props: ['id'],
  setup(props) {
    const product = store.state.mockProducts.find(p => p.id === props.id);
    const chartRef = ref(null);

    onMounted(()=>{
      if (product && window.echarts) {
        const chart = window.echarts.init(chartRef.value);
        const dates = product.prices.map(p=>p.date);
        const prices = product.prices.map(p=>p.price);
        chart.setOption({
          title: { text: '成本价格趋势', left: 'center' },
          tooltip: { trigger: 'axis', formatter: '{b}<br/>价格: {c}元' },
          xAxis: { type: 'category', data: dates },
          yAxis: { type: 'value', name: '价格 (元)' },
          series: [{ name: '价格', type: 'line', data: prices, smooth: true }]
        });
      }
    });

    return { product, chartRef };
  }
};
</script>
