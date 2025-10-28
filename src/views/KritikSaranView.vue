<template>
  <div class="feedback-page">
    <div class="feedback-container">
      <h1 class="title">Form Kritik & Saran - Cafe Sepijak</h1>

      <!-- 🧍 Data Dasar Pengunjung -->
      <section class="section">
        <h2>Data Dasar Pengunjung</h2>
        <div class="form-row">
          <input type="text" placeholder="Nama Lengkap Anda" />
          <input type="text" placeholder="Nomor (HP / ID Nota)" />

          <!-- 🕒 Date & Time Picker -->
          <div class="datetime-group">
            <label>Waktu Kunjungan</label>
            <div class="datetime-inputs">
              <input type="date" v-model="visitDate" />
              <input type="time" v-model="visitTime" />
            </div>
          </div>
        </div>
      </section>

      <!-- 💼 Identitas Pelayanan -->
      <section class="section">
        <h2>Identitas Pelayanan</h2>
        <div class="form-row">
          <select>
            <option>Pilih Nama Kasir</option>
            <option>Raden Bagus Hernandi</option>
            <option>Indira Rahma Alya</option>
          </select>
          <div class="upload-box">
            <input type="file" id="nota" />
            <button>Upload Nota</button>
          </div>
        </div>
      </section>

      <!-- 📝 Isi Saran & Feedback -->
      <section class="section">
        <h2>Isi Saran & Feedback</h2>
        <div class="form-column">
          <textarea placeholder="Isikan Keluhan Anda..."></textarea>
          <textarea placeholder="Kesan & Pesan..."></textarea>
        </div>

        <!-- ⭐ Rating -->
        <div class="rating-section">
          <p>Berikan Rating</p>
          <div class="stars">
            <span
              v-for="n in 5"
              :key="n"
              class="star"
              :class="{ active: n <= rating, hover: n <= hoverRating }"
              @click="setRating(n)"
              @mouseover="hoverRating = n"
              @mouseleave="hoverRating = 0"
            >
              ★
            </span>
          </div>
        </div>
      </section>

      <!-- 📍 Lokasi & Bonus -->
      <section class="section">
        <h2>Lokasi & Bonus</h2>
        <div class="location-box">
          <div class="map-section">
            <button class="map-btn">📍 Buka Map Cafe Sepijak</button>
            <p class="radius-info">
              Radius maksimal <strong>100 meter</strong> dari Cafe Sepijak.
            </p>
          </div>

          <div class="location-options">
            <label><input type="radio" name="loc" /> Auto Detect Lokasi (GPS)</label>
            <label><input type="radio" name="loc" /> Manual Drop Pin di Map</label>
          </div>
        </div>
      </section>

      <!-- ⏱ Durasi Pelayanan -->
      <section class="section">
        <h2>Durasi Pelayanan</h2>
        <div class="form-row">
          <select>
            <option>Kategori</option>
            <option>Cepat</option>
            <option>Cukup</option>
            <option>Lambat</option>
          </select>
          <input type="text" placeholder="Waktu Tunggu Pesanan (misal: 15 menit)" />
        </div>
      </section>

      <!-- 🔘 Tombol Kirim -->
      <button class="submit-btn">Kirim Saran</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const rating = ref(0);
const hoverRating = ref(0);
const visitDate = ref("");
const visitTime = ref("");

const setRating = (value) => {
  rating.value = value;
};
</script>

<style scoped>
/* 🌌 Struktur Halaman */
.feedback-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #1b1b2f 0%, #2e2a52 50%, #473087 100%);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 120px 20px 80px;
  font-family: "Poppins", sans-serif;
  animation: fadeIn 0.6s ease-in;
}

/* 🧊 Kartu Utama */
.feedback-container {
  width: 100%;
  max-width: 900px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 25px;
  padding: 50px 60px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  color: #fff;
}

/* ✨ Judul */
.title {
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 40px;
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* 📦 Section */
.section {
  margin-bottom: 35px;
}

.section h2 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #d8d4ff;
  margin-bottom: 12px;
  border-left: 4px solid #8be9fd;
  padding-left: 10px;
}

/* 🧍 Input & Form */
.form-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.form-column {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

input,
select,
textarea {
  flex: 1;
  min-width: 230px;
  padding: 12px 16px;
  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

input::placeholder,
textarea::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

input:focus,
select:focus,
textarea:focus {
  background: rgba(255, 255, 255, 0.2);
  box-shadow: 0 0 8px rgba(189, 147, 249, 0.6);
  outline: none;
}

/* ✅ Warna teks dropdown */
option {
  color: #1b1b2f;
  background-color: #ffffff;
}

/* 🗓️ DateTime Group */
.datetime-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 250px;
}

.datetime-group label {
  font-size: 0.9rem;
  color: #d8d4ff;
}

.datetime-inputs {
  display: flex;
  gap: 8px;
}

.datetime-inputs input[type="date"],
.datetime-inputs input[type="time"] {
  flex: 1;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 12px;
  padding: 12px;
  color: #fff;
  font-size: 0.9rem;
}

.datetime-inputs input:focus {
  background: rgba(255, 255, 255, 0.2);
  box-shadow: 0 0 8px rgba(189, 147, 249, 0.6);
}

/* 🗂️ Upload Nota */
.upload-box {
  display: flex;
  align-items: center;
  gap: 10px;
}

.upload-box button {
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  color: #1e1f3b;
  border: none;
  padding: 9px 18px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.3s ease;
}

.upload-box button:hover {
  transform: scale(1.05);
  filter: brightness(1.1);
}

/* ⭐ Rating */
.rating-section {
  margin-top: 16px;
}

.rating-section p {
  margin-bottom: 6px;
  color: #ddd;
}

.stars {
  display: flex;
  gap: 6px;
  font-size: 1.8rem;
}

.star {
  cursor: pointer;
  color: rgba(255, 255, 255, 0.2);
  transition: transform 0.2s, color 0.2s;
}

.star.hover,
.star.active {
  color: #ffd700;
  text-shadow: 0 0 8px rgba(255, 215, 0, 0.8);
}

.star:hover {
  transform: scale(1.2);
}

/* 📍 Lokasi */
.location-box {
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
  justify-content: space-between;
  align-items: flex-start;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 15px;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.05);
}

.map-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.map-btn {
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #fff;
  font-weight: 600;
  border-radius: 10px;
  padding: 14px 22px;
  transition: 0.3s ease;
}

.map-btn:hover {
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  color: #1e1f3b;
}

.radius-info {
  font-size: 0.85rem;
  color: #cfc9ff;
}

.location-options {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  flex: 1;
  font-size: 0.9rem;
  color: #e3dcff;
}

/* 🚀 Tombol Submit */
.submit-btn {
  display: block;
  width: 100%;
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  color: #1e1f3b;
  font-size: 1rem;
  font-weight: 700;
  padding: 16px 0;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: 0.3s ease;
  margin-top: 20px;
}

.submit-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.1);
}

/* 🌈 Animasi */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 📱 Responsif */
@media (max-width: 768px) {
  .feedback-container {
    padding: 35px 25px;
  }
  .form-row {
    flex-direction: column;
  }
  .location-box {
    flex-direction: column;
  }
  .map-section,
  .location-options {
    width: 100%;
  }
  .datetime-inputs {
    flex-direction: column;
  }
}
</style>
