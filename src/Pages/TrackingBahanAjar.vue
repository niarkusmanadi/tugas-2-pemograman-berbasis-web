<script setup lang="ts">
import { ref } from 'vue'
import { dataTracking } from '../data'

const query = ref('')
const result = ref<any | null>(null)
const message = ref('')

const cariData = () => {
  message.value = ''
  result.value = null
  const input = query.value.trim()

  if (!input) {
    message.value = 'Masukkan nomor Delivery Order'
    return
  }

  const ditemukan = Object.values(dataTracking).find(item =>
    item.nomorDO.toLowerCase().includes(input.toLowerCase())
  )

  if (ditemukan) {
    result.value = ditemukan
  } else {
    message.value = 'Data tidak ditemukan. Pastikan nomor DO benar.'
  }
}
</script>

<template>
  <div class="w-full px-4 py-8">
    <h1 class="text-2xl font-bold mb-6">Tracking Bahan Ajar</h1>
    <div class="w-full flex-col justify-center items-center">
      <div class="cari flex flex-col items-center gap-2 w-full max-w-xl mx-auto">
        <label for="cari-data" class="block text-center font-semibold">Nomor Delivery Order</label>
        <input
          v-model="query"
          type="text"
          id="cari-data"
          placeholder="Masukkan Nomor Delivery Order"
          class="block border w-full p-2 rounded-[5px]"
        >
        <button
          @click="cariData"
          type="button"
          class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition w-full mt-5"
        >Cari</button>
      </div>

      <div class="w-full mt-4">
        <p v-if="message" class="text-center text-red-500 font-bold">{{ message }}</p>
      </div>

      <div v-if="result" class="mt-4 w-full">
        <div class="bg-white p-4 rounded-lg shadow-md">
          <h3 class="text-lg font-bold text-blue-600 mb-3">{{ result.nama }}</h3>
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div><strong>Nomor DO:</strong> <span>{{ result.nomorDO }}</span></div>
            <div><strong>Status:</strong> <span class="text-green-600 font-bold">{{ result.status }}</span></div>
            <div><strong>Ekspedisi:</strong> <span>{{ result.ekspedisi }}</span></div>
            <div><strong>Tanggal Kirim:</strong> <span>{{ result.tanggalKirim }}</span></div>
            <div><strong>Paket:</strong> <span>{{ result.paket }}</span></div>
            <div><strong>Total:</strong> <span>{{ result.total }}</span></div>
          </div>
          <div class="mt-4">
            <h4 class="font-bold text-gray-700 mb-2">Perjalanan Paket:</h4>
            <div class="space-y-2">
              <div v-for="item in result.perjalanan" :key="item.waktu" class="bg-gray-50 p-2 rounded text-sm">
                <div class="text-gray-600">{{ item.waktu }}</div>
                <div class="text-gray-700">{{ item.keterangan }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>