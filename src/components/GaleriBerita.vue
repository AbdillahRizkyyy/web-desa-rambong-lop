<script setup lang="ts">
import { Wheat, TreePine, Users, Building2, Package, Waves, ArrowRight, Calendar, Tag } from '@lucide/vue'
import { ref } from 'vue'
import { globalState } from '../stores/dataStore'
import { useScrollReveal } from '../composables/useScrollReveal'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const galeriIcons: any[] = [Wheat, TreePine, Users, Building2, Package, Waves]
const galeriLabels = [
  'Panen Padi', 'Perkebunan Karet', 'Gotong Royong',
  'Kantor Gampong', 'Kerajinan Purun', 'Perikanan Darat',
]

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

        <div class="grid grid-cols-3 sm:grid-cols-6 gap-3">
          <div
            v-for="(icon, i) in galeriIcons"
            :key="i"
            class="aspect-square card flex flex-col items-center justify-center gap-2 cursor-pointer hover:shadow-md hover:border-g-200 transition-all group"
          >
            <component :is="icon" :size="28" class="text-n-300 group-hover:text-g-500 transition-colors" />
            <p class="text-xs text-n-400 font-medium text-center leading-tight px-1 group-hover:text-n-600">
              {{ galeriLabels[i] }}
            </p>
          </div>
        </div>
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
  </section>
</template>
