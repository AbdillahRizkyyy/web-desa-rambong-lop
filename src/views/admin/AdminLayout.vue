<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-gray-200 flex flex-col fixed h-full z-10">
      <!-- Logo -->
      <div class="h-16 flex items-center gap-3 px-5 border-b border-gray-100">
        <div class="w-8 h-8 rounded-lg bg-green-700 flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
        </div>
        <div>
          <p class="text-sm font-bold text-gray-900 leading-none">Admin Panel</p>
          <p class="text-xs text-gray-400 mt-0.5">Rambong Lop</p>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 p-3 space-y-0.5 overflow-y-auto">
        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2 mt-1">Menu Utama</p>
        <NavItem to="/admin" :exact="true" icon="grid">Dashboard</NavItem>

        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2 mt-3">Konten</p>
        <NavItem to="/admin/berita" icon="newspaper">Berita & Pengumuman</NavItem>
        <NavItem to="/admin/galeri" icon="image">Galeri Foto</NavItem>
        <NavItem to="/admin/profil" icon="info">Profil Desa</NavItem>
        <NavItem to="/admin/statistik" icon="bar-chart">Statistik</NavItem>

        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2 mt-3">Layanan</p>
        <NavItem to="/admin/pengaduan" icon="message-square">Pengaduan Warga</NavItem>

        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2 mt-3">Kelembagaan</p>
        <NavItem to="/admin/pejabat" icon="users">Perangkat Desa</NavItem>
        <NavItem to="/admin/lembaga" icon="building">Lembaga Kemasyarakatan</NavItem>

        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2 mt-3">Pembangunan</p>
        <NavItem to="/admin/potensi" icon="star">Potensi Desa</NavItem>
        <NavItem to="/admin/sdgs" icon="target">SDGs Desa</NavItem>
        <NavItem to="/admin/apbdes" icon="wallet">APBDes</NavItem>
        <NavItem to="/admin/program" icon="layers">Program RPJM</NavItem>
      </nav>

      <!-- User + Logout -->
      <div class="p-3 border-t border-gray-100">
        <div class="flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-50">
          <div class="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
            <span class="text-green-700 font-bold text-xs">A</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-semibold text-gray-800 truncate">{{ userEmail }}</p>
            <p class="text-xs text-gray-400">Administrator</p>
          </div>
          <button @click="handleLogout" title="Logout" class="text-gray-400 hover:text-red-500 transition-colors cursor-pointer">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          </button>
        </div>
      </div>
    </aside>

    <!-- Main content area -->
    <div class="flex-1 ml-64 flex flex-col min-h-screen">
      <!-- Top bar -->
      <header class="h-16 bg-white border-b border-gray-200 flex items-center px-6 sticky top-0 z-10">
        <div class="flex items-center gap-2 text-sm text-gray-500">
          <a href="/" target="_blank" class="hover:text-green-700 transition-colors flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            Lihat Website
          </a>
          <span class="text-gray-200">|</span>
          <span class="text-gray-800 font-medium">{{ currentPageTitle }}</span>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-6">
        <router-view />
      </main>
    </div>

    <!-- Global Toast Notification -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-4 sm:translate-y-0 sm:translate-x-4"
      enter-to-class="opacity-100 translate-y-0 sm:translate-x-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0 sm:translate-x-0"
      leave-to-class="opacity-0 translate-y-4 sm:translate-y-0 sm:translate-x-4"
    >
      <div v-if="isVisible" class="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border bg-white" :class="type === 'success' ? 'border-green-100' : 'border-red-100'">
        <div class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" :class="type === 'success' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'">
          <svg v-if="type === 'success'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </div>
        <p class="text-sm font-semibold text-gray-800">{{ message }}</p>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { supabase } from '../../lib/supabase'
import NavItem from './NavItem.vue'
import { useToast } from '../../composables/useToast'

const router = useRouter()
const route = useRoute()
const userEmail = ref('')
const { isVisible, message, type } = useToast()

const pageTitles: Record<string, string> = {
  '/admin': 'Dashboard',
  '/admin/berita': 'Berita & Pengumuman',
  '/admin/profil': 'Profil Desa',
  '/admin/statistik': 'Statistik',
  '/admin/pejabat': 'Perangkat Desa',
  '/admin/lembaga': 'Lembaga Kemasyarakatan',
  '/admin/potensi': 'Potensi Desa',
  '/admin/sdgs': 'SDGs Desa',
  '/admin/apbdes': 'APBDes',
  '/admin/program': 'Program RPJM',
  '/admin/pengaduan': 'Pengaduan Warga',
}

const currentPageTitle = computed(() => pageTitles[route.path] || 'Admin')

onMounted(async () => {
  const { data: { user } } = await supabase.auth.getUser()
  if (user) userEmail.value = user.email || ''
})

const handleLogout = async () => {
  await supabase.auth.signOut()
  router.push('/admin/login')
}
</script>
