<script setup>
// Di sini nanti bisa kamu ambil data dari backend (Laravel API)
// Contoh dummy data sementara:
const stats = [
  { label: 'Jumlah Pegawai', value: 12, icon: '👨‍💼', color: '#4ade80' },
  { label: 'Kritik & Saran', value: 37, icon: '💬', color: '#60a5fa' },
  { label: 'Polling Masuk', value: 124, icon: '📊', color: '#facc15' },
  { label: 'Pelanggan Aktif', value: 89, icon: '☕', color: '#f87171' },
]
</script>

<template>
  <div class="admin-dashboard">
    <!-- Header -->
    <header class="header">
      <h1>Dashboard Admin</h1>
      <p>Selamat datang kembali, Admin 👋</p>
    </header>

    <!-- Statistik Ringkas -->
    <section class="stats-grid">
      <div
        v-for="(item, index) in stats"
        :key="index"
        class="stat-card"
        :style="{ borderTopColor: item.color }"
      >
        <div class="icon">{{ item.icon }}</div>
        <div class="info">
          <h2>{{ item.value }}</h2>
          <p>{{ item.label }}</p>
        </div>
      </div>
    </section>

    <!-- Konten Tambahan -->
    <section class="content">
      <h3>Aktivitas Terbaru</h3>
      <ul class="activity-list">
        <li>📝 User memberikan saran untuk pelayanan kasir</li>
        <li>📋 Pegawai baru “Kasir 5” ditambahkan</li>
        <li>💬 Kritik baru diterima dari pelanggan tetap</li>
        <li>📈 10 suara baru ditambahkan ke polling “Kopi Favorit”</li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #1e1b4b, #3b0764);
  color: #f8fafc;
  padding: 2rem;
  font-family: 'Poppins', sans-serif;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
}

.header h1 {
  font-size: 2.2rem;
  font-weight: 700;
  color: #a5b4fc;
}

.header p {
  font-size: 1.1rem;
  color: #e0e7ff;
  margin-top: 0.3rem;
}

/* Statistik grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  border-top: 5px solid;
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.15);
}

.icon {
  font-size: 2rem;
  margin-bottom: 0.8rem;
}

.info h2 {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
  color: #fff;
}

.info p {
  font-size: 1rem;
  color: #c7d2fe;
}

/* Aktivitas */
.content {
  background: rgba(255, 255, 255, 0.06);
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.content h3 {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: #c7d2fe;
}

.activity-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.activity-list li {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 0.7rem;
  padding: 0.8rem 1rem;
  margin-bottom: 0.6rem;
  color: #f3f4f6;
  transition: background 0.3s ease;
}

.activity-list li:hover {
  background: rgba(255, 255, 255, 0.15);
}
</style>
