<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-xl font-bold text-gray-900">Berita & Pengumuman</h1>
        <p class="text-sm text-gray-500 mt-0.5">Kelola artikel dan pengumuman yang tampil di website</p>
      </div>
      <button @click="openModal()" class="flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-800 transition-colors cursor-pointer">
        <span>+ Tambah Berita</span>
      </button>
    </div>

    <!-- Skeleton -->
    <AdminSkeleton v-if="loading" type="table" :rows="5" :cols="4" />

    <!-- Table -->
    <div v-else class="bg-white rounded-xl border border-gray-100 shadow-xs overflow-hidden">
      <div v-if="items.length === 0" class="p-8 text-center text-gray-400">
        Belum ada berita. Klik "Tambah Berita" untuk memulai.
      </div>
      <table v-else class="w-full text-sm">
        <thead class="bg-gray-50 border-b border-gray-100">
          <tr>
            <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Judul</th>
            <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Kategori</th>
            <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tanggal</th>
            <th class="px-5 py-3"></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          <tr v-for="item in items" :key="item.id" class="hover:bg-gray-50 transition-colors">
            <td class="px-5 py-3 font-medium text-gray-800">{{ item.judul }}</td>
            <td class="px-5 py-3">
              <span class="px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-xs font-medium border border-green-100">{{ item.kategori }}</span>
            </td>
            <td class="px-5 py-3 text-gray-500">{{ item.tanggal }}</td>
            <td class="px-5 py-3 text-right">
              <button @click="openModal(item)" class="text-gray-400 hover:text-blue-600 transition-colors mr-3 cursor-pointer text-xs font-medium">Edit</button>
              <button @click="deleteItem(item.id)" class="text-gray-400 hover:text-red-600 transition-colors cursor-pointer text-xs font-medium">Hapus</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div class="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 class="font-bold text-gray-900">{{ editItem ? 'Edit Berita' : 'Tambah Berita' }}</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 cursor-pointer">✕</button>
        </div>
        <form @submit.prevent="saveItem" class="p-6 space-y-4">
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Judul Berita *</label>
            <input v-model="form.judul" required class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Kategori *</label>
              <select v-model="form.kategori" required class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Pemerintahan</option>
                <option>Ekonomi</option>
                <option>Kesehatan</option>
                <option>Infrastruktur</option>
                <option>Sosial Budaya</option>
                <option>Pendidikan</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Tanggal *</label>
              <input type="date" v-model="form.tanggal" required class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Ringkasan Singkat</label>
            <textarea v-model="form.ringkasan" rows="2" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"></textarea>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Isi Berita Lengkap</label>
            <textarea v-model="form.konten" rows="8" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Foto Berita</label>
            <ImageUpload v-model="form.image_url" folder="berita" preview-height="160px" />
          </div>
          <div class="flex gap-3 pt-2">
            <button type="button" @click="closeModal" class="flex-1 border border-gray-200 text-gray-600 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 cursor-pointer">Batal</button>
            <button type="submit" :disabled="saving" class="flex-1 bg-green-700 text-white py-2 rounded-lg text-sm font-semibold hover:bg-green-800 disabled:opacity-50 cursor-pointer">
              {{ saving ? 'Menyimpan...' : 'Simpan' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../../lib/supabase'
import AdminSkeleton from './AdminSkeleton.vue'
import ImageUpload from './ImageUpload.vue'
import { useToast } from '../../composables/useToast'

const { showToast } = useToast()
const items = ref<any[]>([])
const loading = ref(true)
const showModal = ref(false)
const saving = ref(false)
const editItem = ref<any>(null)

const form = ref({ judul: '', kategori: 'Pemerintahan', tanggal: '', ringkasan: '', konten: '', image_url: '' })

const fetchItems = async () => {
  loading.value = true
  const { data } = await supabase.from('berita').select('*').order('created_at', { ascending: false })
  items.value = data || []
  loading.value = false
}

const openModal = (item?: any) => {
  editItem.value = item || null
  if (item) {
    form.value = { judul: item.judul, kategori: item.kategori, tanggal: item.tanggal, ringkasan: item.ringkasan || '', konten: item.konten || '', image_url: item.image_url || '' }
  } else {
    form.value = { judul: '', kategori: 'Pemerintahan', tanggal: new Date().toISOString().split('T')[0], ringkasan: '', konten: '', image_url: '' }
  }
  showModal.value = true
}

const closeModal = () => { showModal.value = false; editItem.value = null }

const saveItem = async () => {
  saving.value = true
  if (editItem.value) {
    await supabase.from('berita').update(form.value).eq('id', editItem.value.id)
  } else {
    await supabase.from('berita').insert(form.value)
  }
  saving.value = false
  closeModal()
  showToast('Berita berhasil disimpan!')
  fetchItems()
}

const deleteItem = async (id: number) => {
  if (!confirm('Yakin hapus berita ini?')) return
  await supabase.from('berita').delete().eq('id', id)
  showToast('Berita berhasil dihapus!')
  fetchItems()
}

onMounted(fetchItems)
</script>
