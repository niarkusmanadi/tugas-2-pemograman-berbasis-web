<script setup lang="ts">
import { currentUser } from '../auth'
import { logoutUser } from '../auth'
import Navbar from '../Components/Navbar.vue'
import InformasiBahanAjarPage from './InformasiBahanAjarPage.vue'
import TrackingBahanAjar from './TrackingBahanAjar.vue'
import { computed, ref } from 'vue'

const greeting = computed(() => {
  const jam = new Date().getHours()
  if (jam >= 5 && jam < 11) return 'Selamat Pagi'
  if (jam >= 11 && jam < 15) return 'Selamat Siang'
  if (jam >= 15 && jam < 18) return 'Selamat Sore'
  return 'Selamat Malam'
})

const currentView = ref('dashboard')
</script>

<template>
  <Navbar @navigate="currentView = $event" />
  <div class="flex-1 p-8">
    <div class="max-w-6xl mx-auto">
      <div v-if="currentView === 'dashboard'">
        <div class="flex items-center justify-between mb-8">
          <h1 class="text-2xl font-bold">Dashboard</h1>
          <div>
            <button @click="logoutUser()" class="px-4 py-2 bg-red-600 text-white rounded">Logout</button>
          </div>
        </div>

        <div class="bg-white p-6 rounded shadow">
          <h4 id="salam" class="text-xl font-semibold">{{ greeting }}</h4>
          <p class="text-lg">Selamat datang, <strong>{{ currentUser?.nama }}</strong></p>
          <p class="text-sm text-gray-600 mt-2">Email: {{ currentUser?.email }}</p>
          <p class="text-sm text-gray-600">Role: {{ currentUser?.role || 'Pengguna' }}</p>
        </div>
      </div>

      <div v-else-if="currentView === 'informasi'">
        <InformasiBahanAjarPage />
      </div>

      <div v-else-if="currentView === 'tracking'">
        <TrackingBahanAjar />
      </div>

      <div v-else>
        <p class="text-gray-600">Halaman belum tersedia.</p>
      </div>
    </div>
  </div>
</template>

