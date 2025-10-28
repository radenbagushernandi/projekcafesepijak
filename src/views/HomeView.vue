<script setup>
/* Tidak perlu import apa pun untuk halaman ini */
</script>

<template>
  <main class="home-page">
    <!-- 🌟 Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h2>Selamat Datang di <span>Cafe Sepijak</span></h2>
        <p>
          Nikmati aroma kopi terbaik dan suasana yang menenangkan setiap harinya di tempat kami.
        </p>
        <button class="btn">☕ Lihat Menu</button>
      </div>
    </section>

    <!-- 🏡 About Section -->
    <section class="about">
      <h3>Tentang Kami</h3>
      <p>
        Cafe Sepijak hadir untuk para pecinta kopi sejati. Kami menyajikan berbagai pilihan kopi
        nusantara dengan cita rasa otentik dan suasana yang hangat untuk menemani waktu santai Anda.
        Setiap cangkir disajikan dengan sepenuh hati, karena kami percaya kopi terbaik lahir dari
        ketulusan.
      </p>
    </section>

    <!-- ⚡ Footer -->
    <footer>
      <p>© 2025 <strong>Cafe Sepijak</strong>. Semua hak cipta dilindungi.</p>
    </footer>
  </main>
</template>

<style scoped>
/* 🌌 Struktur Halaman */
.home-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #1b1b2f 0%, #2e2a52 50%, #473087 100%);
  color: #fff;
  font-family: "Poppins", sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: fadeIn 0.6s ease-in;
}

/* 🌟 Hero Section */
.hero {
  width: 100%;
  height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  padding: 0 20px;
}

.hero-content {
  max-width: 800px;
}

.hero h2 {
  font-size: 2.4rem;
  font-weight: 700;
  margin-bottom: 18px;
  line-height: 1.3;
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero p {
  font-size: 1.1rem;
  color: #ddd;
  margin-bottom: 30px;
}

/* ☕ Tombol */
.btn {
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  color: #1b1b2f;
  border: none;
  padding: 14px 34px;
  border-radius: 30px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s ease;
  box-shadow: 0 4px 15px rgba(189, 147, 249, 0.3);
}

.btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.1);
}

/* 🏡 About Section */
.about {
  max-width: 900px;
  text-align: center;
  margin: 60px 20px;
  background: rgba(255, 255, 255, 0.08);
  padding: 40px 50px;
  border-radius: 20px;
  backdrop-filter: blur(12px);
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.3);
}

.about h3 {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 18px;
  color: #d8d4ff;
}

.about p {
  font-size: 1rem;
  line-height: 1.8;
  color: #eaeaea;
}

/* ⚡ Footer */
footer {
  width: 100%;
  text-align: center;
  padding: 25px 0;
  margin-top: auto;
  font-size: 0.9rem;
  color: #ccc;
  background: rgba(255, 255, 255, 0.05);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

/* 🌈 Animasi */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 📱 Responsif */
@media (max-width: 768px) {
  .hero h2 {
    font-size: 1.8rem;
  }
  .about {
    padding: 30px 25px;
  }
}
</style>
