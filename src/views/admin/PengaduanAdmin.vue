<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-xl font-bold text-gray-900">Data Pengaduan Warga</h1>
      <p class="text-sm text-gray-500 mt-0.5">Kelola aspirasi, saran, dan pengaduan dari warga gampong</p>
    </div>

    <div v-if="loading" class="animate-pulse space-y-4">
      <div v-for="i in 3" :key="i" class="h-24 bg-gray-100 rounded-xl"></div>
    </div>
    
    <div v-else-if="items.length === 0" class="text-center py-12 bg-white rounded-xl border border-gray-100">
      <p class="text-gray-500">Belum ada data pengaduan masuk.</p>
    </div>

    <div v-else class="space-y-4">
      <div v-for="item in items" :key="item.id" class="bg-white rounded-xl border border-gray-100 p-5 flex flex-col md:flex-row gap-5">
        <div class="flex-1 space-y-2">
          <div class="flex items-start justify-between">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded uppercase tracking-wider">{{ item.jenis }}</span>
                <span class="text-xs text-gray-400">{{ formatDate(item.created_at) }}</span>
              </div>
              <h3 class="font-semibold text-gray-800">{{ item.nama }}</h3>
              <p class="text-xs text-gray-500">📞 {{ item.telepon }}</p>
            </div>
            <select
              v-model="item.status"
              @change="updateStatus(item.id, item.status)"
              :class="[
                'text-xs font-semibold px-3 py-1.5 rounded-lg border-2 focus:outline-none cursor-pointer',
                item.status === 'Selesai' ? 'border-green-200 text-green-700 bg-green-50' :
                item.status === 'Diproses' ? 'border-blue-200 text-blue-700 bg-blue-50' :
                'border-orange-200 text-orange-700 bg-orange-50'
              ]"
            >
              <option value="Menunggu">Menunggu</option>
              <option value="Diproses">Diproses</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>
          
          <div class="bg-gray-50 rounded-lg p-3 text-sm text-gray-700 mt-2 border border-gray-100">
            {{ item.pesan }}
          </div>
        </div>
        
        <div class="flex items-end justify-end md:justify-start">
          <button @click="deleteItem(item.id)" class="text-xs font-semibold text-red-600 hover:text-red-700 hover:underline">Hapus Pesan</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../../lib/supabase'
import { useToast } from '../../composables/useToast'

const { showToast } = useToast()
const loading = ref(true)
const items = ref<any[]>([])

const fetchItems = async () => {
  loading.value = true
  const { data } = await supabase.from('pengaduan').select('*').order('created_at', { ascending: false })
  items.value = data || []
  loading.value = false
}

onMounted(fetchItems)

const updateStatus = async (id: number, status: string) => {
  const { error } = await supabase.from('pengaduan').update({ status }).eq('id', id)
  if (!error) {
    showToast(`Status berhasil diubah menjadi ${status}`)
  } else {
    showToast('Gagal mengubah status', 'error')
  }
}

const deleteItem = async (id: number) => {
  if (!confirm('Hapus pesan pengaduan ini secara permanen?')) return
  
  const { error } = await supabase.from('pengaduan').delete().eq('id', id)
  if (!error) {
    items.value = items.value.filter(item => item.id !== id)
    showToast('Pesan berhasil dihapus!')
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
  })
}
</script>
