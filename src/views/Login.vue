<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
      <h2 class="text-3xl font-bold text-center mb-6">欢迎使用售后报修系统</h2>
      <div class="mb-4">
        <label class="block text-sm font-bold mb-2">用户名</label>
        <input v-model="username" class="w-full px-4 py-3 border rounded" placeholder="请输入用户名" />
      </div>
      <div class="mb-6">
        <label class="block text-sm font-bold mb-2">密码</label>
        <input v-model="password" type="password" class="w-full px-4 py-3 border rounded" placeholder="请输入密码" />
      </div>
      <button @click="doLogin" class="w-full bg-blue-600 text-white py-3 rounded">登录</button>
      <button @click="wechatLogin" class="w-full mt-3 bg-green-500 text-white py-3 rounded flex items-center justify-center gap-2">
        <i class="fab fa-weixin"></i> 微信登录
      </button>
      <p class="text-center mt-4">还没有账号？ <router-link class="text-blue-600" to="/register">立即注册</router-link></p>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import store from '../store';
import { useRouter } from 'vue-router';

export default {
  setup() {
    const username = ref('');
    const password = ref('');
    const router = useRouter();

    function doLogin() {
      const res = store.login(username.value, password.value);
      if (res.ok) {
        alert('登录成功');
        router.push('/home');
      } else {
        alert(res.message || '登录失败');
      }
    }
    function wechatLogin() {
      store.state.currentUser = 'user';
      store.state.currentRole = 'normal';
      alert('微信登录成功（模拟）');
      router.push('/home');
    }

    return { username, password, doLogin, wechatLogin };
  }
};
</script>
