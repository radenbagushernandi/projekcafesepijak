<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'
import './assets/style.css'
import './assets/navbar.css'

import { onMounted, onBeforeUnmount } from 'vue'

const route = useRoute()

onMounted(() => {
  const navbar = document.querySelector('.navbar')
  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled')
    } else {
      navbar?.classList.remove('scrolled')
    }
  }
  window.addEventListener('scroll', onScroll)
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
})
</script>

<template>
  <div id="app">
    <!-- Navbar hanya tampil di halaman user -->
    <nav v-if="!route.path.startsWith('/admin')" class="navbar">
      <div class="nav-container">
        <h1 class="logo">☕ Cafe Sepijak</h1>
        <div class="nav-links">
          <RouterLink to="/">Beranda</RouterLink>
          <RouterLink to="/kritik-saran">Kritik & Saran</RouterLink>
          <RouterLink to="/polling">Polling Event</RouterLink>
        </div>
      </div>
    </nav>

    <!-- Router View -->
    <RouterView />
  </div>
</template>
