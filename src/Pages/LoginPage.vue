<script setup lang="ts">
import { ref } from 'vue';
import { dataPengguna } from '../data.js';
import { loginUser } from '../auth';

const email = ref('');
const password = ref('');
const message = ref('');
const messageType = ref<'success' | 'error' | ''>('');
const showForgotPasswordModal = ref(false);
const showDaftarAkunModal = ref(false);

const openForgotPasswordModal = () => {
  showForgotPasswordModal.value = true;
};

const closeForgotPasswordModal = () => {
  showForgotPasswordModal.value = false;
};

const openDaftarAkun = () => {
  showDaftarAkunModal.value = true;
};

const closeDaftarAkun = () => {
  showDaftarAkunModal.value = false;
};

const login = () => {
  message.value = '';
  messageType.value = '';

  if (!email.value || !password.value) {
    message.value = 'Email dan password harus diisi.';
    messageType.value = 'error';
    return;
  }

  const user = dataPengguna.find(
    (item) => item.email === email.value && item.password === password.value
  );

  if (user) {
    loginUser(user);
    message.value = `Login berhasil! Selamat datang, ${user.nama}.`;
    messageType.value = 'success';
    // clear form
    email.value = '';
    password.value = '';
  } else {
    message.value = 'Email atau password salah.';
    messageType.value = 'error';
  }
};
</script>

<template>
  <div class="bg-white p-8 rounded-2xl shadow-lg w-80 m-auto">
    <img
      src="/img/UT-logo.png"
      alt="Logo Universitas Terbuka"
      class="w-32 mx-auto mb-6"
    />
    <h2 class="text-2xl font-bold text-center mb-6">Login</h2>

    <form @submit.prevent="login">
      <div class="mb-4">
        <label class="block text-sm mb-1">Email</label>
        <input
          type="email"
          v-model="email"
          placeholder="Masukkan email"
          required
          class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div class="mb-2">
        <label class="block text-sm mb-1">Password</label>
        <input
          type="password"
          v-model="password"
          placeholder="Masukkan password"
          required
          class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div class="text-right mb-4">
        <button
          type="button"
          @click="openForgotPasswordModal"
          class="text-sm text-blue-500 hover:underline"
        >
          Lupa Password?
        </button>
      </div>

      <button
        type="submit"
        class="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Masuk
      </button>

      <p class="text-center text-sm mt-4">
        Belum punya akun?
        <button
          type="button"
          @click="openDaftarAkun"
          class="text-blue-500 hover:underline"
        >
          Daftar
        </button>
      </p>
    </form>

    <p
      v-if="message"
      :class="[
        'mt-4 text-center text-sm',
        messageType === 'success' ? 'text-green-600' : 'text-red-600'
      ]"
    >
      {{ message }}
    </p>
  </div>

  <div
    v-if="showForgotPasswordModal"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    @click.self="closeForgotPasswordModal"
  >
    <div class="bg-white p-8 rounded-2xl shadow-lg w-80">
      <h3 class="text-xl font-bold mb-4 text-center">Lupa Password</h3>
      <p class="text-center">
        Silahkan hubungi administrator untuk reset password.
      </p>
      <button
        type="button"
        @click="closeForgotPasswordModal"
        class="w-full bg-blue-500 text-white py-2 my-5 rounded-lg hover:bg-blue-600 transition"
      >
        Tutup
      </button>
    </div>
  </div>

  <div
    v-if="showDaftarAkunModal"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    @click.self="closeDaftarAkun"
  >
    <div class="bg-white p-8 rounded-2xl shadow-lg w-80">
      <h3 class="text-xl font-bold mb-4 text-center">Daftar</h3>
      <p class="text-center">
        Silahkan hubungi administrator untuk mendaftar kuliah di Universitas Terbuka.
      </p>
      <button
        type="button"
        @click="closeDaftarAkun"
        class="w-full bg-blue-500 text-white py-2 my-5 rounded-lg hover:bg-blue-600 transition"
      >
        Tutup
      </button>
    </div>
  </div>
</template>
