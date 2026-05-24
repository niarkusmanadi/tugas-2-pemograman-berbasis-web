<script setup lang="ts">
import { ref } from 'vue'
import Navbar from '../Components/Navbar.vue'
import { dataBahanAjar } from '../dataBahanAjar'

const stok = ref([...dataBahanAjar.stok])

const kodeLokasi = ref('')
const kodeBarang = ref('')
const namaBarang = ref('')
const jenisBarang = ref('')
const edisi = ref('')
const qty = ref<number | null>(null)
const coverFile = ref<File | null>(null)
const coverPreview = ref<string | null>(null)

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files && target.files[0]
  if (file) {
    coverFile.value = file
    const reader = new FileReader()
    reader.onload = () => {
      coverPreview.value = String(reader.result)
    }
    reader.readAsDataURL(file)
  } else {
    coverFile.value = null
    coverPreview.value = null
  }
}

const addItem = (e: Event) => {
  e.preventDefault()
  if (!kodeBarang.value || !namaBarang.value) return

  stok.value.push({
    kode: kodeBarang.value,
    judul: namaBarang.value,
    kategori: jenisBarang.value || 'Umum',
    upbjj: kodeLokasi.value || 'Unknown',
    lokasiRak: edisi.value || '-',
    harga: 0,
    qty: Number(qty.value) || 0,
    safety: 0,
    catatanHTML: coverPreview.value ? `<img src="${coverPreview.value}" alt="cover" class="h-16"/>` : ''
  })

  kodeLokasi.value = ''
  kodeBarang.value = ''
  namaBarang.value = ''
  jenisBarang.value = ''
  edisi.value = ''
  qty.value = null
  coverFile.value = null
  coverPreview.value = null
}
</script>

<template>
  <div class="w-full px-4 py-8">
    <h1 class="text-2xl font-bold mb-6">Stock Informasi Bahan Ajar</h1>

    <div class="overflow-x-auto mb-6">
      <table id="table-bahan-ajar" class="w-full border border-gray-300 rounded-md text-sm text-left">
        <thead class="bg-gray-800 text-white">
          <tr>
            <th class="px-4 py-3 border">Kode</th>
            <th class="px-4 py-3 border">Judul</th>
            <th class="px-4 py-3 border">Kategori</th>
            <th class="px-4 py-3 border">UPBJJ</th>
            <th class="px-4 py-3 border">Rak / Edisi</th>
            <th class="px-4 py-3 border">Stok</th>
            <th class="px-4 py-3 border">Safety</th>
            <th class="px-4 py-3 border">Status</th>
            <th class="px-4 py-3 border">Cover</th>
          </tr>
        </thead>
        <tbody class="text-gray-700">
          <tr v-for="item in stok" :key="item.kode" class="odd:bg-white even:bg-gray-50">
            <td class="px-4 py-2 border">{{ item.kode }}</td>
            <td class="px-4 py-2 border">{{ item.judul }}</td>
            <td class="px-4 py-2 border">{{ item.kategori }}</td>
            <td class="px-4 py-2 border">{{ item.upbjj }}</td>
            <td class="px-4 py-2 border">{{ item.lokasiRak }}</td>
            <td class="px-4 py-2 border">{{ item.qty }}</td>
            <td class="px-4 py-2 border">{{ item.safety }}</td>
            <td class="px-4 py-2 border">
              <span :class="item.qty > 0 ? 'text-green-600 font-bold' : 'text-red-600 font-bold'">
                {{ item.qty > 0 ? 'Tersedia' : 'Habis' }}
              </span>
              </td>
            <td class="px-4 py-2 border">
              <span v-if="item.catatanHTML" v-html="item.catatanHTML"></span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="mt-8 bg-gray-100 p-6 rounded-lg">
      <h2 class="text-xl font-bold mb-4">Tambah Bahan Ajar</h2>
      <form @submit.prevent="addItem" id="form-tambah-bahan-ajar" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Kode Lokasi</label>
          <input v-model="kodeLokasi" type="text" id="kodeLokasi" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Kode Barang</label>
          <input v-model="kodeBarang" type="text" id="kodeBarang" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Nama Barang</label>
          <input v-model="namaBarang" type="text" id="namaBarang" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Jenis Barang</label>
          <input v-model="jenisBarang" type="text" id="jenisBarang" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Edisi / Lokasi Rak</label>
          <input v-model="edisi" type="text" id="edisi" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Stok</label>
          <input v-model.number="qty" type="number" id="stok" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
        </div>
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700">Cover (Upload Gambar)</label>
          <input @change="onFileChange" type="file" id="cover" accept="image/*" class="mt-1 block w-full border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500">
          <div v-if="coverPreview" class="mt-2">
            <img :src="coverPreview" alt="preview" class="h-24 object-contain">
          </div>
        </div>
        <div class="md:col-span-2">
          <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Tambah Bahan Ajar</button>
        </div>
      </form>
    </div>
  </div>
</template>