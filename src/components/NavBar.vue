<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import {
  Home, User, Eye, Map, Building2, Leaf, ClipboardList,
  Globe, Wallet, Image, Phone, ChevronRight, AlignJustify, X
} from '@lucide/vue'
import { globalState } from '../stores/dataStore'

const isScrolled = ref(false)
const isMenuOpen = ref(false)
const activeSection = ref('beranda')

const navLinks = [
  { id: 'beranda',     label: 'Beranda',     Icon: Home },
  { id: 'profil',      label: 'Profil',      Icon: User },
  { id: 'visi-misi',   label: 'Visi & Misi', Icon: Eye },
  { id: 'peta',        label: 'Peta',        Icon: Map },
  { id: 'pemerintahan',label: 'Pemerintahan',Icon: Building2 },
  { id: 'potensi',     label: 'Potensi',     Icon: Leaf },
  { id: 'program',     label: 'Program',     Icon: ClipboardList },
  { id: 'sdgs',        label: 'SDGs',        Icon: Globe },
  { id: 'anggaran',    label: 'Anggaran',    Icon: Wallet },
  { id: 'galeri',      label: 'Galeri',      Icon: Image },
  { id: 'kontak',      label: 'Kontak',      Icon: Phone },
]

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  isMenuOpen.value = false
}

function handleScroll() {
  isScrolled.value = window.scrollY > 40
  for (let i = navLinks.length - 1; i >= 0; i--) {
    const el = document.getElementById(navLinks[i].id)
    if (el && window.scrollY >= el.offsetTop - 120) {
      activeSection.value = navLinks[i].id
      break
    }
  }
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-white/95 backdrop-blur-sm border-b border-n-200 shadow-xs py-3'
        : 'bg-transparent py-5',
    ]"
  >
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
      <!-- Logo -->
      <button @click="scrollToSection('beranda')" class="flex items-center gap-2.5 group cursor-pointer">
        <img v-if="globalState.profil?.logo_url" :src="globalState.profil.logo_url" alt="Logo" class="h-9 w-auto object-contain shrink-0 transition-transform group-hover:scale-105" />
        <div v-else class="w-8 h-8 rounded-lg bg-g-700 flex items-center justify-center transition-transform group-hover:scale-105 shrink-0">
          <Leaf :size="16" color="white" />
        </div>
        <div class="text-left">
          <p class="font-display font-bold text-n-800 text-sm leading-tight">Rambong Lop</p>
          <p class="text-n-400 text-xs leading-tight">Madat, Aceh Timur</p>
        </div>
      </button>

      <!-- Desktop Nav — show only labels, no icons for cleanliness -->
      <div class="hidden xl:flex items-center gap-0.5">
        <button
          v-for="link in navLinks"
          :key="link.id"
          @click="scrollToSection(link.id)"
          :class="[
            'px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer',
            activeSection === link.id
              ? 'bg-g-700 text-white'
              : 'text-n-500 hover:text-n-800 hover:bg-n-100',
          ]"
        >
          {{ link.label }}
        </button>
      </div>

      <!-- CTA + Hamburger -->
      <div class="flex items-center gap-2">
        <button
          @click="scrollToSection('kontak')"
          class="btn-primary hidden sm:inline-flex text-xs py-2 px-4"
        >
          Hubungi Kami
          <ChevronRight :size="14" />
        </button>

        <button
          @click="isMenuOpen = !isMenuOpen"
          class="xl:hidden btn-ghost p-2"
          aria-label="Menu"
        >
          <component :is="isMenuOpen ? X : AlignJustify" :size="20" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMenuOpen"
        class="xl:hidden absolute top-full left-4 right-4 mt-2 card p-3 grid grid-cols-3 gap-1"
      >
        <button
          v-for="link in navLinks"
          :key="link.id"
          @click="scrollToSection(link.id)"
          :class="[
            'flex flex-col items-center gap-1.5 px-2 py-3 rounded-lg text-xs font-semibold transition-all cursor-pointer',
            activeSection === link.id
              ? 'bg-g-700 text-white'
              : 'text-n-500 hover:bg-n-50 hover:text-n-800',
          ]"
        >
          <component :is="link.Icon" :size="18" />
          {{ link.label }}
        </button>
      </div>
    </transition>
  </nav>
</template>
