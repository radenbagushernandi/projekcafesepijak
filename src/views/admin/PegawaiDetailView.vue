<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const pegawaiId = route.params.id

// Dummy data sementara
const pegawai = ref({
  id: pegawaiId,
  nama: `Kasir ${pegawaiId}`,
  jabatan: 'Kasir',
  rating: 4.6,
  totalSaran: 5,
})

const saranList = ref([
  { id: 1, user: 'Dewi', isi: 'Kasirnya ramah dan cepat!', rating: 5 },
  { id: 2, user: 'Bagus', isi: 'Perlu senyum sedikit lagi 😅', rating: 4 },
  { id: 3, user: 'Rani', isi: 'Pelayanan baik dan sopan.', rating: 5 },
])

const kembali = () => {
  router.push('/admin/pegawai')
}
</script>

<template>
  <div class="pegawai-detail">
    <button class="btn-back" @click="kembali">← Kembali</button>

    <header class="header">
      <h1>{{ pegawai.nama }}</h1>
      <p>Jabatan: {{ pegawai.jabatan }}</p>
      <p>Rating Rata-rata: ⭐ {{ pegawai.rating }}</p>
      <p>Total Kritik & Saran: {{ pegawai.totalSaran }}</p>
    </header>

    <section class="saran-section">
      <h3>Kritik & Saran Pengunjung</h3>
      <div v-if="saranList.length">
        <div v-for="saran in saranList" :key="saran.id" class="saran-card">
          <p class="user"><strong>{{ saran.user }}</strong> memberi rating ⭐ {{ saran.rating }}</p>
          <p class="isi">{{ saran.isi }}</p>
        </div>
      </div>
      <p v-else>Tidak ada saran untuk pegawai ini.</p>
    </section>
  </div>
</template>

<style scoped>
.pegawai-detail {
  min-height: 100vh;
  background: linear-gradient(135deg, #1e1b4b, #3b0764);
  color: #f8fafc;
  padding: 2rem;
  font-family: 'Poppins', sans-serif;
}

.btn-back {
  background: #60a5fa;
  color: white;
  border: none;
  padding: 0.6rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  margin-bottom: 1.5rem;
  transition: 0.3s;
}
.btn-back:hover {
  background: #3b82f6;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
}

.header h1 {
  color: #a5b4fc;
  font-size: 2rem;
}

.saran-section {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.saran-section h3 {
  margin-bottom: 1rem;
  color: #c7d2fe;
  font-weight: 600;
}

.saran-card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 0.7rem;
  padding: 1rem;
  margin-bottom: 0.8rem;
  transition: background 0.3s;
}

.saran-card:hover {
  background: rgba(255, 255, 255, 0.2);
}

.user {
  color: #93c5fd;
  margin-bottom: 0.3rem;
}

.isi {
  color: #f1f5f9;
}
</style>
