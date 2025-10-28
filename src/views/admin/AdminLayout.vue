<script setup>
import { useRouter, useRoute } from "vue-router";
import { computed, ref } from "vue";

const router = useRouter();
const route = useRoute();

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: "📊" },
  { name: "Pegawai", path: "/admin/pegawai", icon: "👥" },
];

const adminName = ref("Admin Cafe");

const goTo = (path) => router.push(path);

const logout = () => {
  if (confirm("Yakin ingin keluar dari panel admin?")) {
    localStorage.removeItem("isAdminLoggedIn");
    router.push("/admin/login");
  }
};

const isActive = (path) => computed(() => route.path === path);
</script>

<template>
  <div class="admin-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <h2 class="logo">Cafe Sepijak</h2>
      <nav class="menu">
        <ul>
          <li
            v-for="item in menuItems"
            :key="item.name"
            @click="goTo(item.path)"
            class="nav-item"
            :class="{ active: isActive(item.path).value }"
          >
            <span class="icon">{{ item.icon }}</span>
            <span class="label">{{ item.name }}</span>
          </li>
        </ul>
      </nav>

      <!-- Logout dipindahkan sedikit ke atas -->
      <button class="logout-btn" @click="logout">Logout</button>
    </aside>

    <!-- Konten utama -->
    <main class="main-content">
      <header class="topbar">
        <h1 class="page-title">
          {{
            menuItems.find((item) => item.path === route.path)?.name ||
            "Panel Admin"
          }}
        </h1>

        <div class="admin-profile">
          <div class="admin-info">
            <span class="admin-name">{{ adminName }}</span>
            <small class="role">Administrator</small>
          </div>
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="admin"
            class="admin-avatar"
          />
        </div>
      </header>

      <div class="content-wrapper">
        <router-view />
      </div>
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  display: flex;
  height: 100vh;
  background: linear-gradient(135deg, #1a103d 0%, #2e1a6b 50%, #3b0764 100%);
  color: #f8fafc;
  font-family: "Poppins", sans-serif;
}

/* === Sidebar === */
.sidebar {
  width: 250px;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(15px);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1.8rem 1.2rem;
  box-shadow: 4px 0 25px rgba(0, 0, 0, 0.25);
}

.logo {
  font-size: 1.4rem;
  text-align: center;
  font-weight: 700;
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1.2rem;
}

.menu {
  flex-grow: 1;
}

nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1rem;
  margin-bottom: 0.3rem;
  color: #d1d5db;
  font-size: 1rem;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.25s ease-in-out;
}

.nav-item:hover,
.nav-item.active {
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  color: #1b1b2f;
  font-weight: 600;
  transform: translateX(5px);
  box-shadow: 0 3px 10px rgba(189, 147, 249, 0.3);
}

/* Tombol Logout lebih rapat ke menu */
.logout-btn {
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #f8fafc;
  padding: 0.7rem 1rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: 0.3s ease;
  width: 100%;
  text-align: center;
  margin-top: 0.8rem;
}

.logout-btn:hover {
  background: linear-gradient(90deg, #f87171, #ef4444);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 3px 12px rgba(239, 68, 68, 0.4);
}

/* === Konten utama === */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1rem 2rem;
}

.page-title {
  font-size: 1.4rem;
  font-weight: 600;
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.admin-profile {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.admin-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 2px solid rgba(189, 147, 249, 0.6);
}

.admin-info {
  display: flex;
  flex-direction: column;
  text-align: right;
  line-height: 1.2;
}

.admin-name {
  font-weight: 600;
  font-size: 0.95rem;
}

.role {
  font-size: 0.75rem;
  color: #a1a1aa;
}

.content-wrapper {
  flex: 1;
  overflow-y: auto;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.02);
}
</style>
