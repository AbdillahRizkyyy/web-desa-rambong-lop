<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div><h1 class="text-xl font-bold text-gray-900">{{ title }}</h1><p class="text-sm text-gray-500 mt-0.5">{{ subtitle }}</p></div>
      <button @click="openModal()" class="flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-800 transition-colors cursor-pointer">+ Tambah</button>
    </div>

    <!-- Skeleton while loading -->
    <AdminSkeleton v-if="loading" type="table" :cols="columns.length + 1" :rows="6" />

    <!-- Table -->
    <div v-else class="bg-white rounded-xl border border-gray-100 shadow-xs overflow-hidden">
      <div v-if="items.length === 0" class="p-8 text-center text-gray-400">Belum ada data.</div>
      <table v-else class="w-full text-sm">
        <thead class="bg-gray-50 border-b border-gray-100">
          <tr>
            <th v-for="col in columns" :key="col.key" class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{{ col.label }}</th>
            <th class="px-5 py-3"></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          <tr v-for="item in items" :key="item.id" class="hover:bg-gray-50 transition-colors">
            <td v-for="col in columns" :key="col.key" class="px-5 py-3 text-gray-700">{{ item[col.key] }}</td>
            <td class="px-5 py-3 text-right">
              <button @click="openModal(item)" class="text-gray-400 hover:text-blue-600 mr-3 text-xs font-medium cursor-pointer">Edit</button>
              <button @click="deleteItem(item.id)" class="text-gray-400 hover:text-red-600 text-xs font-medium cursor-pointer">Hapus</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div class="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 class="font-bold text-gray-900">{{ editItem ? 'Edit Data' : 'Tambah Data' }}</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 cursor-pointer">✕</button>
        </div>
        <form @submit.prevent="saveItem" class="p-5 space-y-3">
          <div v-for="field in fields" :key="field.key">
            <label class="block text-xs font-semibold text-gray-600 mb-1">{{ field.label }}</label>
            <input v-if="field.type !== 'select'" v-model="form[field.key]" :type="field.type || 'text'" :required="field.required" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div class="flex gap-3 pt-2">
            <button type="button" @click="closeModal" class="flex-1 border border-gray-200 text-gray-600 py-2 rounded-lg text-sm font-medium cursor-pointer">Batal</button>
            <button type="submit" :disabled="saving" class="flex-1 bg-green-700 text-white py-2 rounded-lg text-sm font-semibold disabled:opacity-50 cursor-pointer">{{ saving ? 'Menyimpan...' : 'Simpan' }}</button>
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
import { useToast } from '../../composables/useToast'

const { showToast } = useToast()
const props = defineProps<{
  tableName: string
  title: string
  subtitle: string
  columns: { key: string; label: string }[]
  fields: { key: string; label: string; type?: string; required?: boolean }[]
  orderBy?: string
}>()

const items = ref<any[]>([])
const loading = ref(true)
const showModal = ref(false)
const saving = ref(false)
const editItem = ref<any>(null)
const form = ref<Record<string, any>>({})

const fetchItems = async () => {
  loading.value = true
  const query = supabase.from(props.tableName).select('*')
  if (props.orderBy) query.order(props.orderBy)
  const { data } = await query
  items.value = data || []
  loading.value = false
}

const openModal = (item?: any) => {
  editItem.value = item || null
  form.value = item ? { ...item } : props.fields.reduce((acc, f) => ({ ...acc, [f.key]: '' }), {})
  showModal.value = true
}

const closeModal = () => { showModal.value = false }

const saveItem = async () => {
  saving.value = true
  const payload = { ...form.value }
  delete payload.id
  delete payload.created_at
  if (editItem.value) {
    await supabase.from(props.tableName).update(payload).eq('id', editItem.value.id)
  } else {
    await supabase.from(props.tableName).insert(payload)
  }
  saving.value = false
  closeModal()
  showToast('Data berhasil disimpan!')
  fetchItems()
}

const deleteItem = async (id: number) => {
  if (!confirm('Yakin hapus data ini?')) return
  await supabase.from(props.tableName).delete().eq('id', id)
  showToast('Data berhasil dihapus!')
  fetchItems()
}

onMounted(fetchItems)
</script>
