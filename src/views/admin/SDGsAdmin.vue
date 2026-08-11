<template>
  <div class="space-y-6">
    <div><h1 class="text-xl font-bold text-gray-900">SDGs Desa</h1><p class="text-sm text-gray-500 mt-0.5">Update persentase capaian 18 tujuan SDGs Desa</p></div>

    <AdminSkeleton v-if="loading" type="sdgs" />
    <form v-else @submit.prevent="save" class="bg-white rounded-xl border border-gray-100 shadow-xs overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b border-gray-100">
          <tr>
            <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">No</th>
            <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Tujuan</th>
            <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase w-32">Persen (%)</th>
            <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase w-40">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          <tr v-for="item in items" :key="item.id" class="hover:bg-gray-50">
            <td class="px-5 py-3">
              <span class="w-7 h-7 rounded-md inline-flex items-center justify-center text-white text-xs font-bold" :style="{ backgroundColor: item.warna }">{{ item.no }}</span>
            </td>
            <td class="px-5 py-3 font-medium text-gray-800">{{ item.judul }}</td>
            <td class="px-5 py-3">
              <input v-model.number="item.persen" type="number" min="0" max="100" class="w-20 border border-gray-200 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </td>
            <td class="px-5 py-3">
              <select v-model="item.status" class="w-full border border-gray-200 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Direncanakan</option>
                <option>Dalam Proses</option>
                <option>Tercapai</option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="p-4 flex justify-end border-t border-gray-100">
        <button type="submit" :disabled="saving" class="bg-green-700 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-green-800 disabled:opacity-50 cursor-pointer">
          {{ saving ? 'Menyimpan...' : 'Simpan Semua Perubahan' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../../lib/supabase'
import AdminSkeleton from './AdminSkeleton.vue'
import { useToast } from '../../composables/useToast'

const { showToast } = useToast()
const items = ref<any[]>([])
const loading = ref(true)
const saving = ref(false)

onMounted(async () => {
  const { data } = await supabase.from('sdgs_desa').select('*').order('no')
  items.value = data || []
  loading.value = false
})

const save = async () => {
  saving.value = true
  for (const item of items.value) {
    await supabase.from('sdgs_desa').update({ persen: item.persen, status: item.status }).eq('id', item.id)
  }
  saving.value = false
  showToast('SDGs berhasil diperbarui!')
}
</script>
