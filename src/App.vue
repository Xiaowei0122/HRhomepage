<template>
  <div class="min-h-screen flex flex-col">
    <HeaderBar v-if="isLoggedIn" @logout="handleLogout" />
    <router-view />
  </div>
</template>

<script>
import { computed } from 'vue';
import HeaderBar from './components/HeaderBar.vue';
import store from './store';

export default {
  components: { HeaderBar },
  setup() {
    const isLoggedIn = computed(() => !!store.state.currentUser);
    function handleLogout() {
      store.logout();
    }
    return { isLoggedIn, handleLogout };
  }
};
</script>
