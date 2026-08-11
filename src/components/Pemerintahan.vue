<script setup lang="ts">
import { Crown, ClipboardList, DollarSign, BarChart2, Gavel, HandHeart, Users, BookOpen, Star } from '@lucide/vue'
import { ref } from 'vue'
import { globalState } from '../stores/dataStore'
import { useScrollReveal } from '../composables/useScrollReveal'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const jabatanIcons: Record<string, any> = {
  'Kepala Desa (Keuchik)':          Crown,
  'Sekdes (Sekretaris Gampong)':    ClipboardList,
  'Kepala Urusan Keuangan':         DollarSign,
  'Kepala Urusan Perencanaan':      BarChart2,
  'Kepala Seksi Pemerintahan':      Gavel,
  'Kepala Seksi Pelayanan':         HandHeart,
}

const lembagaIcons: Record<string, any> = {
  TPG: Gavel,
  LPM: Users,
  PKK: HandHeart,
  KT:  Star,
}
</script>

<template>
  <section ref="sectionRef" id="pemerintahan" class="py-24 bg-n-0">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Header -->
      <div class="mb-14 reveal">
        <p class="section-label mb-3">Pemerintahan</p>
        <h2 class="section-title mb-1">Perangkat Gampong</h2>
        <hr class="divider w-12 mt-4" />
      </div>

      <!-- Perangkat table-style -->
      <div class="mb-16 reveal reveal-delay-200">
        <h3 class="text-sm font-bold text-n-500 uppercase tracking-wider mb-5">Struktur Organisasi 2026–2031</h3>
        <div class="border border-n-200 rounded-xl overflow-hidden">
          <div
            v-for="(p, i) in globalState.pejabat"
            :key="i"
            :class="[
              'flex items-center gap-5 px-6 py-4 border-b border-n-100 last:border-0 transition-colors hover:bg-n-50',
              i === 0 ? 'bg-g-50' : '',
            ]"
          >
            <div :class="['w-9 h-9 rounded-lg flex items-center justify-center shrink-0', i === 0 ? 'bg-g-700 text-white' : 'icon-box']">
              <component :is="jabatanIcons[p.jabatan] || BookOpen" :size="16" />
            </div>
            <div class="flex-1 min-w-0">
              <p :class="['font-semibold text-sm', i === 0 ? 'text-g-700' : 'text-n-800']">{{ p.nama }}</p>
              <p class="text-xs text-n-400 mt-0.5">{{ p.jabatan }}</p>
            </div>
            <span class="badge badge-neutral text-xs hidden sm:inline-flex">{{ p.periode }}</span>
          </div>
        </div>
      </div>

      <!-- Lembaga -->
      <div>
        <h3 class="text-sm font-bold text-n-500 uppercase tracking-wider mb-6">Lembaga Kemasyarakatan</h3>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="(l, i) in globalState.lembaga"
            :key="l.singkatan"
            class="card p-5 reveal reveal-up"
            :style="{ transitionDelay: `${i * 100}ms` }"
          >
            <div class="flex items-start justify-between mb-4">
              <div class="icon-box"><component :is="lembagaIcons[l.singkatan] || Users" :size="18" /></div>
              <span class="badge badge-green text-xs">{{ l.singkatan }}</span>
            </div>
            <h4 class="font-semibold text-n-800 text-sm mb-2 leading-snug">{{ l.nama }}</h4>
            <p class="text-n-500 text-xs leading-relaxed">{{ l.deskripsi }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
