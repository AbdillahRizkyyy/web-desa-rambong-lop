<template>
  <div class="space-y-6">
    <div><h1 class="text-xl font-bold text-gray-900">Profil Desa</h1><p class="text-sm text-gray-500 mt-0.5">Visi, misi, sejarah, dan batas wilayah gampong</p></div>

    <div v-if="loading"><AdminSkeleton type="form" :sections="3" :fieldsPerSection="3" /></div>
    <form v-else @submit.prevent="save" class="space-y-5">
      <div class="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <h2 class="font-semibold text-gray-800">Visi & Misi</h2>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">Visi Gampong *</label>
          <textarea v-model="form.visi" rows="3" required class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"></textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">Misi (pisahkan dengan baris baru)</label>
          <textarea v-model="misiText" rows="4" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" placeholder="Misi 1&#10;Misi 2&#10;Misi 3"></textarea>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <h2 class="font-semibold text-gray-800">Sejarah & Geografis</h2>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">Sejarah Desa</label>
          <textarea v-model="form.sejarah" rows="4" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"></textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">Jarak ke Ibu Kota</label>
          <input v-model="form.jarak" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Batas Utara</label>
            <input v-model="form.batas_utara" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Batas Timur</label>
            <input v-model="form.batas_timur" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Batas Selatan</label>
            <input v-model="form.batas_selatan" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Batas Barat</label>
            <input v-model="form.batas_barat" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        </div>
      </div>
      <div class="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <h2 class="font-semibold text-gray-800">Kontak & Media Sosial</h2>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Telepon</label>
            <input v-model="form.telepon" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Email</label>
            <input v-model="form.email" type="email" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div class="col-span-2">
            <label class="block text-xs font-semibold text-gray-600 mb-1">Jam Pelayanan</label>
            <input v-model="form.jam_pelayanan" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div class="col-span-2">
            <label class="block text-xs font-semibold text-gray-600 mb-1">Alamat Kantor</label>
            <textarea v-model="form.alamat" rows="2" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"></textarea>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Link Facebook</label>
            <input v-model="form.facebook" type="url" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Link Instagram</label>
            <input v-model="form.instagram" type="url" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div class="col-span-2">
            <label class="block text-xs font-semibold text-gray-600 mb-1">Link YouTube</label>
            <input v-model="form.youtube" type="url" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        </div>
      </div>
      <div class="bg-white rounded-xl border border-gray-100 p-6">
        <label class="block text-xs font-semibold text-gray-600 mb-3">Logo Desa</label>
        <ImageUpload v-model="form.logo_url" folder="profil" preview-height="160px" />
        <p class="text-xs text-gray-400 mt-2">Logo akan tampil di header website dan footer.</p>
      </div>

      <div class="flex justify-end">
        <button type="submit" :disabled="saving" class="bg-green-700 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-green-800 disabled:opacity-50 cursor-pointer">
          {{ saving ? 'Menyimpan...' : 'Simpan Perubahan' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { supabase } from '../../lib/supabase'
import AdminSkeleton from './AdminSkeleton.vue'
import ImageUpload from './ImageUpload.vue'
import { useToast } from '../../composables/useToast'

const { showToast } = useToast()
const loading = ref(true)
const saving = ref(false)
const form = ref({ visi: '', misi: [] as string[], sejarah: '', jarak: '', batas_utara: '', batas_timur: '', batas_selatan: '', batas_barat: '', logo_url: '', alamat: '', jam_pelayanan: '', telepon: '', email: '', facebook: '', instagram: '', youtube: '' })

const misiText = computed({
  get: () => form.value.misi.join('\n'),
  set: (val) => { form.value.misi = val.split('\n').filter(l => l.trim()) }
})

onMounted(async () => {
  const { data } = await supabase.from('profil_desa').select('*').limit(1).single()
  if (data) form.value = { ...form.value, ...data }
  loading.value = false
})

const save = async () => {
  saving.value = true
  await supabase.from('profil_desa').update({ ...form.value }).eq('id', 1)
  saving.value = false
  showToast('Perubahan berhasil disimpan!')
}
</script>
