<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
      <h2 class="text-3xl font-bold text-center mb-6">注册新账号</h2>
      <div class="mb-4">
        <label class="block text-sm font-bold mb-2">用户名</label>
        <input v-model="username" class="w-full px-4 py-3 border rounded" placeholder="请输入用户名" />
      </div>
      <div class="mb-4">
        <label class="block text-sm font-bold mb-2">密码</label>
        <input v-model="password" type="password" class="w-full px-4 py-3 border rounded" placeholder="请输入密码" />
      </div>
      <div class="mb-6">
        <label class="block text-sm font-bold mb-2">确认密码</label>
        <input v-model="confirmPassword" type="password" class="w-full px-4 py-3 border rounded" placeholder="请再次输入密码" />
      </div>
      <button @click="doRegister" class="w-full bg-green-600 text-white py-3 rounded">注册</button>
      <p class="text-center mt-4">已有账号？ <router-link class="text-blue-600" to="/login">返回登录</router-link></p>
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
    const confirmPassword = ref('');
    const router = useRouter();

    function doRegister() {
      if (password.value !== confirmPassword.value) {
        alert('两次输入密码不一致');
        return;
      }
      const res = store.register(username.value, password.value);
      if (res.ok) {
        alert('注册成功，请登录');
        router.push('/login');
      } else {
        alert(res.message);
      }
    }

    return { username, password, confirmPassword, doRegister };
  }
};
</script>
