<script setup lang="ts">
import { ref, computed } from 'vue'
import { BookOpen, MapPin, Compass } from '@lucide/vue'
import { globalState } from '../stores/dataStore'
import { useScrollReveal } from '../composables/useScrollReveal'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const profil = computed(() => globalState.profil)

const batasWilayah = computed(() => [
  { arah: 'Utara',   nilai: profil.value?.batas_utara ?? '' },
  { arah: 'Timur',   nilai: profil.value?.batas_timur ?? '' },
  { arah: 'Selatan', nilai: profil.value?.batas_selatan ?? '' },
  { arah: 'Barat',   nilai: profil.value?.batas_barat ?? '' },
])
</script>

<template>
  <section ref="sectionRef" id="profil" class="py-24 bg-n-0">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Header -->
      <div class="mb-14 reveal">
        <p class="section-label mb-3">Tentang Kami</p>
        <h2 class="section-title mb-4">Profil Gampong</h2>
        <hr class="divider w-12" />
      </div>

      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <!-- Sejarah -->
        <div class="reveal reveal-left">
          <div class="flex items-center gap-3 mb-5">
            <div class="icon-box"><BookOpen :size="18" /></div>
            <h3 class="font-display font-semibold text-n-800 text-lg">Sejarah Gampong</h3>
          </div>
          <p class="text-n-600 leading-relaxed text-base">{{ profil?.sejarah }}</p>

          <!-- Origin callout -->
          <div class="mt-6 card-tinted p-5 rounded-xl">
            <p class="text-xs font-semibold text-g-600 uppercase tracking-wider mb-2">Asal Nama</p>
            <p class="text-n-700 text-sm leading-relaxed">
              <span class="font-semibold text-g-700">"Bak Rambong"</span> (pohon karet) yang
              <span class="font-semibold text-g-700">"Lop"</span> (masuk ke dalam) — menggambarkan
              pohon karet besar di pinggir jalan yang masuk ke dalam wilayah desa.
            </p>
          </div>

          <!-- Jarak -->
          <div class="mt-5 flex items-start gap-3 py-5 border-t border-n-100">
            <div class="icon-box mt-0.5"><MapPin :size="18" /></div>
            <div>
              <p class="text-xs font-semibold text-n-400 uppercase tracking-wide mb-1">Jarak ke Ibu Kota Kabupaten</p>
              <p class="text-n-800 font-medium text-sm">{{ profil?.jarak }}</p>
            </div>
          </div>
        </div>

        <!-- Batas Wilayah -->
        <div class="reveal reveal-right reveal-delay-200">
          <div class="flex items-center gap-3 mb-5">
            <div class="icon-box"><Compass :size="18" /></div>
            <h3 class="font-display font-semibold text-n-800 text-lg">Batas Wilayah</h3>
          </div>

          <div class="space-y-3">
            <div
              v-for="b in batasWilayah"
              :key="b.arah"
              class="flex items-center justify-between py-4 border-b border-n-100 last:border-0"
            >
              <span class="text-sm font-semibold text-n-500 w-20">{{ b.arah }}</span>
              <div class="flex-1 h-px bg-n-100 mx-4" />
              <span class="text-sm font-medium text-n-800 text-right">{{ b.nilai }}</span>
            </div>
          </div>

          <!-- Map hint -->
          <div class="mt-6 card p-4 flex items-center gap-3">
            <div class="icon-box"><MapPin :size="18" /></div>
            <div>
              <p class="text-xs font-semibold text-n-600">Koordinat Gampong</p>
              <p class="text-xs text-n-400 mt-0.5">5.0265°N, 97.7312°E</p>
            </div>
            <a href="#peta" class="ml-auto text-xs font-semibold text-g-600 hover:text-g-800 transition-colors flex items-center gap-1">
              Lihat Peta →
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
