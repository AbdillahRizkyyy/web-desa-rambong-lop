<template>
  <div class="space-y-6">
    <!-- Welcome -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900">Selamat datang, Admin!</h1>
      <p class="text-gray-500 mt-1">Kelola seluruh konten website Gampong Rambong Lop dari sini.</p>
    </div>

    <AdminSkeleton v-if="!dashLoaded" type="dashboard" />

    <template v-else>
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="stat in quickStats" :key="stat.label" class="bg-white rounded-xl border border-gray-100 p-5 shadow-xs">
        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{{ stat.label }}</p>
        <p class="text-2xl font-bold text-gray-900">{{ stat.value }}</p>
      </div>
    </div>

    <!-- Quick actions -->
    <div>
      <h2 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Akses Cepat</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <router-link
          v-for="action in quickActions"
          :key="action.label"
          :to="action.to"
          class="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4 hover:border-green-200 hover:shadow-sm transition-all group"
        >
          <div class="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-700 group-hover:bg-green-100 transition-colors">
            <component :is="action.icon" class="w-5 h-5" />
          </div>
          <div>
            <p class="font-semibold text-gray-800 text-sm group-hover:text-green-700 transition-colors">{{ action.label }}</p>
            <p class="text-xs text-gray-400 mt-0.5">{{ action.desc }}</p>
          </div>
        </router-link>
      </div>
    </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../../lib/supabase'
import AdminSkeleton from './AdminSkeleton.vue'
import {
  Newspaper, MapPin, Wallet, User, Leaf, Target
} from '@lucide/vue'

const dashLoaded = ref(false)

const quickStats = ref([
  { label: 'Berita Dipublikasi', value: '—' },
  { label: 'Perangkat Desa', value: '—' },
  { label: 'Potensi Desa', value: '—' },
  { label: 'SDGs Desa', value: '—' },
])

const quickActions = [
  { label: 'Tambah Berita', desc: 'Publish pengumuman atau artikel', to: '/admin/berita', icon: Newspaper },
  { label: 'Edit Profil Desa', desc: 'Visi, misi, sejarah gampong', to: '/admin/profil', icon: MapPin },
  { label: 'Update APBDes', desc: 'Data anggaran dan pendapatan', to: '/admin/apbdes', icon: Wallet },
  { label: 'Kelola Pejabat', desc: 'Struktur perangkat gampong', to: '/admin/pejabat', icon: User },
  { label: 'Potensi Ekonomi', desc: 'Tambah atau edit potensi desa', to: '/admin/potensi', icon: Leaf },
  { label: 'Progress SDGs', desc: 'Update capaian SDGs desa', to: '/admin/sdgs', icon: Target },
]

onMounted(async () => {
  const [beritaRes, pejabatRes, potensiRes, sdgsRes] = await Promise.all([
    supabase.from('berita').select('id', { count: 'exact', head: true }),
    supabase.from('pejabat_desa').select('id', { count: 'exact', head: true }),
    supabase.from('potensi_desa').select('id', { count: 'exact', head: true }),
    supabase.from('sdgs_desa').select('id', { count: 'exact', head: true }),
  ])
  quickStats.value[0].value = String(beritaRes.count ?? 0)
  quickStats.value[1].value = String(pejabatRes.count ?? 0)
  quickStats.value[2].value = String(potensiRes.count ?? 0)
  quickStats.value[3].value = String(sdgsRes.count ?? 0)
  dashLoaded.value = true
})
</script>
