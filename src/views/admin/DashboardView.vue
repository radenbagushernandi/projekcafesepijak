<script setup>
// Nanti bisa ambil data dari backend (Laravel API)
// Contoh dummy data sementara:
const stats = [
  { label: 'Jumlah Pegawai', value: 12, icon: '👨‍💼', color: '#4ade80' },
  { label: 'Kritik & Saran', value: 37, icon: '💬', color: '#60a5fa' },
  { label: 'Polling Masuk', value: 124, icon: '📊', color: '#facc15' },
]
</script>

<template>
  <div class="dashboard">
    <!-- Header -->
    <header class="dashboard-header">
      <div class="header-text">
        <h1>Dashboard Admin</h1>
        <p>Selamat datang kembali, Admin 👋</p>
      </div>
    </header>

    <!-- Statistik -->
    <section class="stats-section">
      <div
        v-for="(item, index) in stats"
        :key="index"
        class="stat-card"
        :style="{ '--border-color': item.color }"
      >
        <div class="stat-icon">{{ item.icon }}</div>
        <div class="stat-info">
          <h2>{{ item.value }}</h2>
          <p>{{ item.label }}</p>
        </div>
      </div>
    </section>

    <!-- Aktivitas -->
    <section class="activity-section">
      <div class="activity-header">
        <h3>Aktivitas Terbaru</h3>
        <span class="activity-count">4 aktivitas</span>
      </div>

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
/* === Layout Utama === */
.dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #1e1b4b, #3b0764);
  color: #f8fafc;
  padding: 2rem;
  font-family: 'Poppins', sans-serif;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* === Header === */
.dashboard-header {
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.header-text h1 {
  font-size: 2.2rem;
  font-weight: 700;
  color: #a5b4fc;
  letter-spacing: 0.5px;
}

.header-text p {
  font-size: 1.1rem;
  color: #e0e7ff;
  margin-top: 0.4rem;
}

/* === Statistik === */
.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  border-top: 5px solid var(--border-color);
  padding: 1.6rem;
  display: flex;
  align-items: center;
  gap: 1.2rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.stat-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.1);
}

.stat-icon {
  font-size: 2.2rem;
  line-height: 1;
}

.stat-info h2 {
  font-size: 1.9rem;
  font-weight: 700;
  color: #fff;
  margin: 0;
}

.stat-info p {
  font-size: 0.95rem;
  color: #c7d2fe;
  margin: 0;
}

/* === Aktivitas === */
.activity-section {
  background: rgba(255, 255, 255, 0.06);
  border-radius: 1rem;
  padding: 1.8rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(8px);
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.activity-header h3 {
  font-size: 1.3rem;
  color: #c7d2fe;
  font-weight: 600;
}

.activity-count {
  font-size: 0.9rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  color: #a5b4fc;
}

.activity-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.activity-list li {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 0.7rem;
  padding: 0.9rem 1rem;
  margin-bottom: 0.7rem;
  color: #f3f4f6;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.activity-list li:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateX(5px);
}

/* === Responsif === */
@media (max-width: 768px) {
  .header-text h1 {
    font-size: 1.8rem;
  }

  .stat-card {
    flex-direction: column;
    text-align: center;
    gap: 0.6rem;
  }

  .activity-section {
    padding: 1.2rem;
  }

  .activity-header h3 {
    font-size: 1.1rem;
  }
}

@media (max-width: 480px) {
  .dashboard {
    padding: 1.5rem 1rem;
  }

  .header-text h1 {
    font-size: 1.6rem;
  }

  .stat-info h2 {
    font-size: 1.6rem;
  }
}
</style>
