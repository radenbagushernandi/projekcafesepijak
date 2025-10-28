<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Data pegawai contoh
const pegawaiList = ref([
  { id: 1, nama: 'Kasir 1', jabatan: 'Kasir', rating: 4.5 },
  { id: 2, nama: 'Kasir 2', jabatan: 'Pelayan', rating: 4.2 },
  { id: 3, nama: 'Kasir 3', jabatan: 'Barista', rating: 4.8 },
])

const goToDetail = (id) => {
  router.push(`/admin/pegawai/${id}`)
}

const tambahPegawai = () => {
  alert('Fitur tambah pegawai belum dihubungkan ke backend 😊')
}

const editPegawai = (id) => {
  alert(`Edit data pegawai ID ${id}`)
}

const hapusPegawai = (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus pegawai ini?')) {
    pegawaiList.value = pegawaiList.value.filter(p => p.id !== id)
  }
}
</script>

<template>
  <div class="pegawai-list">
    <header class="header">
      <h1>Daftar Pegawai</h1>
      <button class="btn-add" @click="tambahPegawai">+ Tambah Pegawai</button>
    </header>

    <table class="pegawai-table">
      <thead>
        <tr>
          <th>Nama Pegawai</th>
          <th>Jabatan</th>
          <th>Rating</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="pegawai in pegawaiList" :key="pegawai.id">
          <td @click="goToDetail(pegawai.id)" class="pegawai-link">{{ pegawai.nama }}</td>
          <td>{{ pegawai.jabatan }}</td>
          <td>{{ pegawai.rating }}</td>
          <td>
            <button class="btn-edit" @click="editPegawai(pegawai.id)">Edit</button>
            <button class="btn-delete" @click="hapusPegawai(pegawai.id)">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.pegawai-list {
  min-height: 100vh;
  background: linear-gradient(135deg, #1e1b4b, #3b0764);
  color: #f8fafc;
  padding: 2rem;
  font-family: 'Poppins', sans-serif;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.header h1 {
  color: #a5b4fc;
  font-size: 1.8rem;
  font-weight: 600;
}

.btn-add {
  background: #4ade80;
  border: none;
  padding: 0.6rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  font-weight: 600;
  color: #1e293b;
  transition: 0.3s;
}
.btn-add:hover {
  background: #22c55e;
  color: white;
}

.pegawai-table {
  width: 100%;
  border-collapse: collapse;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 0.8rem;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.pegawai-table th,
.pegawai-table td {
  padding: 1rem;
  text-align: left;
}

.pegawai-table th {
  background: rgba(255, 255, 255, 0.12);
  color: #c7d2fe;
  font-weight: 600;
}

.pegawai-link {
  color: #93c5fd;
  cursor: pointer;
  text-decoration: underline;
  transition: 0.3s;
}
.pegawai-link:hover {
  color: #60a5fa;
}

.btn-edit {
  background: #60a5fa;
  border: none;
  color: white;
  padding: 0.4rem 0.7rem;
  margin-right: 0.4rem;
  border-radius: 0.4rem;
  cursor: pointer;
}
.btn-delete {
  background: #f87171;
  border: none;
  color: white;
  padding: 0.4rem 0.7rem;
  border-radius: 0.4rem;
  cursor: pointer;
}
.btn-edit:hover {
  background: #3b82f6;
}
.btn-delete:hover {
  background: #ef4444;
}
</style>
