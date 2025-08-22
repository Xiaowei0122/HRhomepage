import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import Register from '../views/Register.vue';
import Home from '../views/Home.vue';
import Repair from '../views/Repair.vue';
import MyRepairs from '../views/MyRepairs.vue';
import RepairDetail from '../views/RepairDetail.vue';
import EngineerSchedule from '../views/EngineerSchedule.vue';
import Complaint from '../views/Complaint.vue';
import Contact from '../views/Contact.vue';
import AllOrders from '../views/AllOrders.vue';
import ProductQuotes from '../views/ProductQuotes.vue';
import ProductDetail from '../views/ProductDetail.vue';
import store from '../store';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/home', component: Home },
  { path: '/repair', component: Repair },
  { path: '/my-repairs', component: MyRepairs },
  { path: '/repairs/:id', component: RepairDetail, props: true },
  { path: '/engineer-schedule', component: EngineerSchedule },
  { path: '/complaint', component: Complaint },
  { path: '/contact', component: Contact },
  { path: '/all-orders', component: AllOrders },
  { path: '/products', component: ProductQuotes },
  { path: '/products/:id', component: ProductDetail, props: true }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 简单路由守卫：非登录状态下禁止访问部分页面
router.beforeEach((to, from, next) => {
  const publicPages = ['/login', '/register'];
  if (!store.state.currentUser && !publicPages.includes(to.path)) {
    return next('/login');
  }
  next();
});

export default router;
