<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-xl font-bold text-gray-900">Galeri Foto</h1>
        <p class="text-sm text-gray-500 mt-0.5">Kelola foto dokumentasi gampong yang tampil di halaman Galeri</p>
      </div>
      <button @click="openModal()" class="flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-800 transition-colors cursor-pointer">
        <span>+ Tambah Foto</span>
      </button>
    </div>

    <!-- Skeleton -->
    <AdminSkeleton v-if="loading" type="table" :rows="5" :cols="3" />

    <!-- Table -->
    <div v-else class="bg-white rounded-xl border border-gray-100 shadow-xs overflow-hidden">
      <div v-if="items.length === 0" class="p-8 text-center text-gray-400">
        Belum ada foto. Klik "Tambah Foto" untuk memulai.
      </div>
      <table v-else class="w-full text-sm">
        <thead class="bg-gray-50 border-b border-gray-100">
          <tr>
            <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Preview</th>
            <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Judul / Deskripsi</th>
            <th class="px-5 py-3"></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          <tr v-for="item in items" :key="item.id" class="hover:bg-gray-50 transition-colors">
            <td class="px-5 py-3">
              <img v-if="item.image_url" :src="item.image_url" class="h-12 w-20 object-cover rounded-md border border-gray-200" />
              <div v-else class="h-12 w-20 bg-gray-100 rounded-md border border-gray-200 flex items-center justify-center text-gray-400 text-xs">No Image</div>
            </td>
            <td class="px-5 py-3 font-medium text-gray-800">{{ item.judul }}</td>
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
          <h2 class="font-bold text-gray-900">{{ editItem ? 'Edit Foto' : 'Tambah Foto' }}</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 cursor-pointer">✕</button>
        </div>
        <form @submit.prevent="saveItem" class="p-6 space-y-4">
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Judul / Deskripsi *</label>
            <input v-model="form.judul" required placeholder="Cth: Gotong Royong Warga" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Foto *</label>
            <ImageUpload v-model="form.image_url" />
          </div>
          
          <div class="flex gap-3 pt-4">
            <button type="button" @click="closeModal" class="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors cursor-pointer">Batal</button>
            <button type="submit" :disabled="saving || !form.image_url" class="flex-1 bg-green-700 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-green-800 disabled:opacity-50 transition-colors cursor-pointer">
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
import { useToast } from '../../composables/useToast'
import type { GaleriItem } from '../../types'
import AdminSkeleton from './AdminSkeleton.vue'
import ImageUpload from './ImageUpload.vue'
import { globalState, fetchAllData } from '../../stores/dataStore'

const { showToast } = useToast()

const items = ref<GaleriItem[]>([])
const loading = ref(true)
const showModal = ref(false)
const saving = ref(false)
const editItem = ref<GaleriItem | null>(null)

const form = ref({
  judul: '',
  image_url: ''
})

async function fetchData() {
  loading.value = true
  // Force global store to update as well to keep frontend in sync
  await fetchAllData()
  items.value = globalState.galeri || []
  loading.value = false
}

function openModal(item?: GaleriItem) {
  if (item) {
    editItem.value = item
    form.value = {
      judul: item.judul,
      image_url: item.image_url
    }
  } else {
    editItem.value = null
    form.value = {
      judul: '',
      image_url: ''
    }
  }
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  editItem.value = null
}

async function saveItem() {
  if (!form.value.image_url) {
    showToast('Foto wajib diupload', 'error')
    return
  }

  saving.value = true
  const data = {
    judul: form.value.judul,
    image_url: form.value.image_url
  }

  let error
  if (editItem.value?.id) {
    const res = await supabase.from('galeri_desa').update(data).eq('id', editItem.value.id)
    error = res.error
  } else {
    const res = await supabase.from('galeri_desa').insert([data])
    error = res.error
  }

  saving.value = false

  if (error) {
    showToast('Gagal menyimpan data', 'error')
    console.error(error)
  } else {
    showToast(editItem.value ? 'Foto diperbarui' : 'Foto ditambahkan', 'success')
    closeModal()
    fetchData()
  }
}

async function deleteItem(id?: string) {
  if (!id || !confirm('Yakin ingin menghapus foto ini?')) return

  loading.value = true
  const { error } = await supabase.from('galeri_desa').delete().eq('id', id)
  
  if (error) {
    showToast('Gagal menghapus foto', 'error')
    loading.value = false
  } else {
    showToast('Foto dihapus', 'success')
    fetchData()
  }
}

onMounted(() => {
  fetchData()
})
</script>
