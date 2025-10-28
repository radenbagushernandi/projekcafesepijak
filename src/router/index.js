import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // ==========================
    // 👤 USER ROUTES
    // ==========================
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/kritik-saran',
      name: 'kritikSaran',
      component: () => import('../views/KritikSaranView.vue'),
    },
    {
      path: '/polling',
      name: 'polling',
      component: () => import('../views/PollingView.vue'),
    },

    // ==========================
    // 🧑‍💼 ADMIN ROUTES
    // ==========================
    {
      path: '/admin/login',
      name: 'adminLogin',
      component: () => import('../views/admin/AdminLoginView.vue'),
    },
    {
      path: '/admin',
      component: () => import('../views/admin/AdminLayout.vue'), // 🧱 Layout utama admin
      children: [
        {
          path: 'dashboard',
          name: 'adminDashboard',
          component: () => import('../views/admin/DashboardView.vue'),
        },
        {
          path: 'pegawai',
          name: 'pegawaiList',
          component: () => import('../views/admin/PegawaiListView.vue'),
        },
        {
          path: 'pegawai/:id',
          name: 'pegawaiDetail',
          component: () => import('../views/admin/PegawaiDetailView.vue'),
          props: true,
        },
      ],
    },
  ],
})

// 🛡️ Navigation Guard
router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem("isAdminLoggedIn") === "true";
  if (to.path.startsWith("/admin") && to.path !== "/admin/login" && !isLoggedIn) {
    next("/admin/login");
  } else {
    next();
  }
});

export default router
