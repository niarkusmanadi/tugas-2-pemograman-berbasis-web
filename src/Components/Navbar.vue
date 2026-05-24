<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['navigate'])
const mobileMenuOpen = ref(false)
const laporanDropdownOpen = ref(false)

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
  laporanDropdownOpen.value = false
}

const toggleLaporanDropdown = () => {
  laporanDropdownOpen.value = !laporanDropdownOpen.value
}
</script>

<template>
  <nav class="w-full bg-gray-800 text-white shadow-sm">
    <div class="w-full px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <a href="../Pages/DashboardPage.vue" @click.prevent="emit('navigate','dashboard')" class="flex items-center gap-2">
            <img src="/img/UT-logo.png" alt="UT Logo" class="h-12 w-12 bg-white rounded p-1">
          </a>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex md:space-x-1">
          <a href="../Pages/InformasiBahanAjar.vue" @click.prevent="emit('navigate','informasi')" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700">
            Informasi Bahan Ajar
          </a>
          <a href="../Pages/TrackingBahanAjar.vue" @click.prevent="emit('navigate','tracking')" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700">
            Tracking Pengiriman
          </a>
          <div class="relative group">
            <button class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 flex items-center gap-1">
              Laporan
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </button>
            <div class="absolute left-0 mt-0 w-48 rounded-md shadow-lg bg-white text-gray-900 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <a href="#" @click.prevent="emit('navigate','laporan-monitor')" class="block px-4 py-2 text-sm hover:bg-gray-100 rounded-t-md">
                Monitoring Progress DO
              </a>
              <a href="#" @click.prevent="emit('navigate','laporan-rekap')" class="block px-4 py-2 text-sm hover:bg-gray-100 rounded-b-md">
                Rekap Bahan Ajar
              </a>
            </div>
          </div>
          <a href="#" @click.prevent="emit('navigate','history')" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700">
            History Transaksi
          </a>
        </div>

        <!-- Mobile menu button -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-gray-700"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="mobileMenuOpen" class="md:hidden bg-gray-700">
      <div class="px-2 pt-2 pb-3 space-y-1">
        <a href="../Pages/InformasiBahanAjar.vue" @click.prevent="emit('navigate','informasi'); closeMobileMenu()" class="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-600">
          Informasi Bahan Ajar
        </a>
        <a href="../Pages/TrackingBahanAjar.vue" @click.prevent="emit('navigate','tracking'); closeMobileMenu()" class="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-600">
          Tracking Pengiriman
        </a>
        <button
          @click="toggleLaporanDropdown"
          class="w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-gray-600 flex items-center justify-between"
        >
          Laporan
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </button>
        <div v-if="laporanDropdownOpen" class="pl-4 space-y-1">
          <a href="../Pages/LaporanMonitor.vue" @click.prevent="emit('navigate','laporan-monitor'); closeMobileMenu()" class="block px-3 py-2 rounded-md text-sm hover:bg-gray-600">
            Monitoring Progress DO
          </a>
          <a href="../Pages/LaporanRekap.vue" @click.prevent="emit('navigate','laporan-rekap'); closeMobileMenu()" class="block px-3 py-2 rounded-md text-sm hover:bg-gray-600">
            Rekap Bahan Ajar
          </a>
        </div>
        <a href="#" @click.prevent="emit('navigate','history'); closeMobileMenu()" class="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-600">
          History Transaksi
        </a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
nav {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

a {
  cursor: pointer;
  text-decoration: none;
}

button {
  cursor: pointer;
}

img {
  object-fit: contain;
}
</style>

