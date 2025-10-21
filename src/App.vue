<script setup>
import { RouterLink, RouterView } from 'vue-router'
import './assets/style.css'
import './assets/navbar.css'

import { onMounted, onBeforeUnmount } from 'vue'

onMounted(() => {
  const navbar = document.querySelector('.navbar')
  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled')
    } else {
      navbar.classList.remove('scrolled')
    }
  }
  window.addEventListener('scroll', onScroll)
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
})
</script>

<template>
  <div id="app">
    <nav class="navbar">
      <div class="nav-container">
        <h1 class="logo">☕ Cafe Sepijak</h1>
        <div class="nav-links">
          <RouterLink to="/">Beranda</RouterLink>
          <RouterLink to="/about">Kritik & Saran</RouterLink>
          <RouterLink to="/polling">Polling Event</RouterLink>
        </div>
      </div>
    </nav>

    <RouterView />
  </div>
</template>
