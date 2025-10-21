<script setup>
import { ref, onMounted } from "vue";

const artists = ref([
  { id: 1, name: "Raisa", genre: "Pop, R&B Diva", votes: 35, image: "/images/Raisa.jpeg" },
  { id: 2, name: "Tulus", genre: "Indie Pop, Soulful Singer", votes: 28, image: "/images/Tulus.jpg" },
  { id: 3, name: "Sheila On 7", genre: "Legendary All-Rock Band", votes: 20, image: "/images/shielaon7.jpg" },
  { id: 4, name: "Nadin Amizah", genre: "Ethereal Indie Folk", votes: 17, image: "/images/nadin.jpg" },
]);

const animatedVotes = ref(artists.value.map(() => 0));
const selectedArtist = ref(null);

function selectArtist(id) {
  selectedArtist.value = id;
}

function submitVote() {
  if (selectedArtist.value) {
    alert(`Terima kasih! Kamu telah memilih ${artists.value.find(a => a.id === selectedArtist.value).name}.`);
  } else {
    alert("Silakan pilih artis terlebih dahulu!");
  }
}

// Animasi isi bar dari 0 ke persen
onMounted(() => {
  artists.value.forEach((artist, index) => {
    let progress = 0;
    const target = artist.votes;
    const interval = setInterval(() => {
      if (progress < target) {
        progress++;
        animatedVotes.value[index] = progress;
      } else {
        clearInterval(interval);
      }
    }, 20);
  });
});
</script>

<template>
  <section class="polling-container">
    <div class="polling-card">
      <h1 class="title">Polling Artis untuk Event Spesial</h1>
      <p class="subtitle">✨ Pilih bintang tamu favoritmu ✨</p>

      <div class="artist-grid">
        <div
          v-for="(artist, index) in artists"
          :key="artist.id"
          class="artist-card"
          :class="{ selected: selectedArtist === artist.id }"
          @click="selectArtist(artist.id)"
        >
          <img :src="artist.image" :alt="artist.name" class="artist-photo" />
          <div class="artist-info">
            <h3>{{ artist.name }}</h3>
            <p class="genre">{{ artist.genre }}</p>

            <div class="vote-bar">
              <div class="fill" :style="{ width: animatedVotes[index] + '%' }"></div>
            </div>

            <div class="vote-footer">
              <span>{{ animatedVotes[index] }}%</span>
              <button class="vote-btn">Vote</button>
            </div>
          </div>
        </div>
      </div>

      <button class="submit-btn" @click="submitVote">Kirim Pilihan</button>
      <p class="timer">⏱ Polling berakhir dalam: <strong>3 Hari, 12 Jam</strong></p>
    </div>
  </section>
</template>

<style scoped>
.polling-container {
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #1e1f3b 0%, #232946 40%, #4b3ca8 100%);
  color: white;
  min-height: 100vh;
  padding: 50px 20px;
}

.polling-card {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 25px;
  padding: 40px 50px;
  max-width: 1000px;
  width: 100%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.title {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 8px;
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  text-align: center;
  color: #dcdcdc;
  font-size: 1rem;
  margin-bottom: 40px;
}

/* Grid agar posisi tetap rapi seperti versi lama */
.artist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(440px, 1fr));
  gap: 25px;
}

.artist-card {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 20px;
  gap: 20px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  cursor: pointer;
}

.artist-card:hover {
  transform: translateY(-4px);
  border-color: #8be9fd;
  background: rgba(255, 255, 255, 0.15);
}

.artist-card.selected {
  border-color: #bd93f9;
  box-shadow: 0 0 15px #bd93f9;
}

.artist-photo {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid rgba(255, 255, 255, 0.2);
}

.artist-info {
  flex-grow: 1;
}

.artist-info h3 {
  margin: 0;
  font-size: 1.2rem;
  color: #fff;
}

.genre {
  color: #bdbdbd;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

/* Progress Bar dengan animasi halus */
.vote-bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 8px;
}

.vote-bar .fill {
  height: 100%;
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  transition: width 0.6s ease-in-out;
}

.vote-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.vote-btn {
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  border: none;
  padding: 6px 16px;
  border-radius: 10px;
  color: #1e1f3b;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: bold;
  transition: 0.3s;
}

.vote-btn:hover {
  transform: scale(1.05);
  filter: brightness(1.1);
}

.submit-btn {
  background: linear-gradient(90deg, #00e676, #1de9b6);
  color: #0b0b0b;
  font-weight: bold;
  border: none;
  padding: 14px 30px;
  border-radius: 10px;
  margin: 40px auto 10px;
  display: block;
  cursor: pointer;
  font-size: 1.05rem;
  transition: 0.3s;
}

.submit-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.1);
}

.timer {
  text-align: right;
  color: #ccc;
  font-size: 0.9rem;
  margin-top: 10px;
}

/* Responsif */
@media (max-width: 768px) {
  .artist-grid {
    grid-template-columns: 1fr;
  }

  .artist-card {
    flex-direction: column;
    text-align: center;
  }

  .artist-photo {
    width: 100px;
    height: 100px;
  }
}
</style>
