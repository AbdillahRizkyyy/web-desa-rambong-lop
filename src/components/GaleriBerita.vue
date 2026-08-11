<script setup lang="ts">
import { Wheat, TreePine, Users, Building2, Package, Waves, ArrowRight, Calendar, Tag } from '@lucide/vue'
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { globalState } from '../stores/dataStore'
import { useScrollReveal } from '../composables/useScrollReveal'
import { Image, X } from '@lucide/vue'
import type { BeritaItem } from '../types'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const selectedBerita = ref<BeritaItem | null>(null)

const openBerita = (berita: BeritaItem) => {
  selectedBerita.value = berita
  document.body.style.overflow = 'hidden'
}

const closeBerita = () => {
  selectedBerita.value = null
  document.body.style.overflow = ''
}

const activeIndex = ref<number | null>(0)
const isDesktop = ref(false)

const handleResize = () => {
  isDesktop.value = window.innerWidth >= 768
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

const gridStyle = computed(() => {
  if (activeIndex.value === null || !globalState.galeri) return {}
  
  const total = globalState.galeri.length
  if (total === 0) return {}

  if (isDesktop.value) {
    const columns = Array.from({ length: total })
      .map((_, index) => (index === activeIndex.value ? "5fr" : "1fr"))
      .join(" ")
    return { gridTemplateColumns: columns, gridTemplateRows: '1fr' }
  } else {
    const rows = Array.from({ length: total })
      .map((_, index) => (index === activeIndex.value ? "5fr" : "1fr"))
      .join(" ")
    return { gridTemplateRows: rows, gridTemplateColumns: '1fr' }
  }
})

const handleInteraction = (index: number) => {
  activeIndex.value = index
}

const kategoriBg: Record<string, string> = {
  Pemerintahan: 'bg-purple-50 text-purple-700 border-purple-200',
  Ekonomi:      'bg-amber-50 text-amber-700 border-amber-200',
  Kesehatan:    'bg-red-50 text-red-700 border-red-200',
  Infrastruktur:'bg-blue-50 text-blue-700 border-blue-200',
}
</script>

<template>
  <section ref="sectionRef" id="galeri" class="py-24 bg-n-50 border-y border-n-200">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Gallery placeholder -->
      <div class="mb-16 reveal">
        <div class="mb-8">
          <p class="section-label mb-3">Galeri</p>
          <h2 class="section-title">Dokumentasi Gampong</h2>
        </div>

        <div v-if="globalState.galeri?.length === 0" class="text-center py-12 text-n-400 text-sm">
          Belum ada foto galeri.
        </div>
        
        <ul
          v-else
          class="w-full max-w-6xl mx-auto gap-2 grid h-[600px] md:h-[500px] transition-[grid-template-columns,grid-template-rows] duration-500 ease-out"
          :style="gridStyle"
        >
          <li
            v-for="(item, index) in globalState.galeri"
            :key="item.id"
            class="group relative cursor-pointer overflow-hidden rounded-xl border border-n-200 bg-white shadow-sm md:min-w-[80px] min-h-0 min-w-0"
            :data-active="activeIndex === index"
            @mouseenter="handleInteraction(index)"
            @focus="handleInteraction(index)"
            @click="handleInteraction(index)"
            tabindex="0"
          >
            <img
              :src="item.image_url"
              :alt="item.judul"
              class="absolute inset-0 h-full w-full object-cover transition-all duration-300 ease-out scale-110 grayscale group-data-[active=true]:scale-100 group-data-[active=true]:grayscale-0"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

            <article class="absolute inset-0 flex flex-col justify-end gap-2 p-4 md:p-6 pointer-events-none">
              <!-- Vertical Title (Inactive) -->
              <h3 class="hidden origin-left rotate-90 text-sm font-light uppercase tracking-wider text-white/80 opacity-100 transition-all duration-300 ease-out md:block group-data-[active=true]:opacity-0 absolute bottom-8 left-6">
                {{ item.judul }}
              </h3>

              <!-- Icon (Active) -->
              <div class="text-white/90 opacity-0 transition-all duration-300 delay-75 ease-out group-data-[active=true]:opacity-100">
                <Image :size="28" />
              </div>

              <!-- Main Title (Active) -->
              <h3 class="text-xl md:text-2xl font-bold text-white opacity-0 transition-all duration-300 delay-150 ease-out group-data-[active=true]:opacity-100">
                {{ item.judul }}
              </h3>

              <!-- Description (Active, simulated by date/time if available, or just empty space) -->
              <p v-if="item.created_at" class="w-full max-w-xs text-sm text-white/80 opacity-0 transition-all duration-300 delay-200 ease-out group-data-[active=true]:opacity-100">
                Diunggah pada {{ new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) }}
              </p>
            </article>
          </li>
        </ul>
      </div>

      <!-- Berita -->
      <div>
        <div class="mb-8">
          <p class="section-label mb-3">Informasi</p>
          <h2 class="section-title">Berita Terbaru</h2>
        </div>

        <div v-if="globalState.berita.length === 0" class="text-center py-12 text-n-400">
          Belum ada berita. Tambahkan di Admin Panel.
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <article
            v-for="berita in globalState.berita"
            :key="berita.id"
            @click="openBerita(berita)"
            class="card p-5 flex flex-col group cursor-pointer hover:shadow-md transition-shadow"
          >
            <!-- Gambar berita jika ada -->
            <div v-if="berita.image_url" class="aspect-video rounded-lg overflow-hidden mb-4 bg-n-100">
              <img :src="berita.image_url" :alt="berita.judul" class="w-full h-full object-cover" />
            </div>
            <div class="flex items-center justify-between mb-4">
              <span :class="['badge border text-xs', kategoriBg[berita.kategori] || 'bg-n-100 text-n-600 border-n-200']">
                <Tag :size="10" />
                {{ berita.kategori }}
              </span>
              <div class="flex items-center gap-1 text-xs text-n-400">
                <Calendar :size="11" />
                {{ new Date(berita.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) }}
              </div>
            </div>
            <h3 class="font-semibold text-n-800 text-sm leading-snug mb-2 flex-1 group-hover:text-g-700 transition-colors">
              {{ berita.judul }}
            </h3>
            <p class="text-xs text-n-500 leading-relaxed mb-4">{{ berita.ringkasan }}</p>
            <div class="flex items-center gap-1 text-xs font-semibold text-g-600 group-hover:text-g-800 transition-colors mt-auto">
              Baca selengkapnya <ArrowRight :size="12" />
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- Berita Modal -->
    <div v-if="selectedBerita" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="closeBerita"></div>
      <div class="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        <!-- Close Button -->
        <button @click="closeBerita" class="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-md transition-colors cursor-pointer">
          <X :size="18" />
        </button>

        <!-- Image Header -->
        <div v-if="selectedBerita.image_url" class="w-full h-48 sm:h-64 shrink-0 bg-gray-100 relative">
          <img :src="selectedBerita.image_url" :alt="selectedBerita.judul" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <!-- Content Area -->
        <div class="p-6 sm:p-8 overflow-y-auto">
          <div class="flex flex-wrap items-center gap-3 mb-4">
            <span :class="['px-3 py-1 text-xs font-semibold rounded-full border', kategoriBg[selectedBerita.kategori] || 'bg-gray-100 text-gray-600 border-gray-200']">
              {{ selectedBerita.kategori }}
            </span>
            <span class="text-sm text-gray-500 font-medium">
              {{ new Date(selectedBerita.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) }}
            </span>
          </div>

          <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 leading-tight">{{ selectedBerita.judul }}</h2>

          <div class="prose prose-sm sm:prose-base prose-green max-w-none text-gray-700">
            <p v-if="!selectedBerita.konten" class="italic text-gray-500">{{ selectedBerita.ringkasan }}</p>
            <div v-else v-html="selectedBerita.konten.replace(/\n/g, '<br>')"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
