<template>
  <div class="login-page">
    <div class="login-card">
      <h2>Admin Login</h2>

      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <label>Username</label>
          <input v-model="username" type="text" placeholder="Masukkan username" required />
        </div>

        <div class="input-group">
          <label>Password</label>
          <input v-model="password" type="password" placeholder="Masukkan password" required />
        </div>

        <button type="submit" class="btn">Masuk</button>

        <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const username = ref("");
const password = ref("");
const errorMessage = ref("");

// Simulasi akun admin
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "123456",
};

const handleLogin = () => {
  if (username.value === ADMIN_CREDENTIALS.username && password.value === ADMIN_CREDENTIALS.password) {
    localStorage.setItem("isAdminLoggedIn", "true");
    router.push("/admin/dashboard");
  } else {
    errorMessage.value = "Username atau password salah!";
  }
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #1b1b2f 0%, #2e2a52 50%, #473087 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: "Poppins", sans-serif;
}

.login-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(15px);
  border-radius: 16px;
  padding: 40px 50px;
  color: #fff;
  width: 380px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
  text-align: center;
  animation: fadeIn 0.5s ease;
}

h2 {
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 1.8rem;
  margin-bottom: 25px;
}

.input-group {
  text-align: left;
  margin-bottom: 20px;
}

label {
  display: block;
  font-size: 0.9rem;
  margin-bottom: 6px;
  color: #cfc9ff;
}

input {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.2);
}

.btn {
  width: 100%;
  background: linear-gradient(90deg, #8be9fd, #bd93f9);
  color: #1b1b2f;
  font-weight: 600;
  border: none;
  padding: 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  transform: scale(1.05);
}

.error {
  color: #ff6b6b;
  margin-top: 10px;
  font-size: 0.9rem;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
