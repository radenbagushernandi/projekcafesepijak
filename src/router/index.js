import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/kritik-saran',
      name: 'kritikSaran',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/polling',
      name: 'polling',
      component: () => import('../views/PollingView.vue'),
    },
  ],
})

export default router
