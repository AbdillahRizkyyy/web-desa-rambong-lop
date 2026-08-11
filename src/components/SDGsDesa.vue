<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { globalState } from '../stores/dataStore'
import { useScrollReveal } from '../composables/useScrollReveal'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const isRevealed = ref(false)

let observer: IntersectionObserver | null = null
let timeout: ReturnType<typeof setTimeout> | null = null

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      if (timeout) clearTimeout(timeout)
      timeout = setTimeout(() => {
        isRevealed.value = true
      }, 500) // wait for card reveal animation
    } else {
      if (timeout) clearTimeout(timeout)
      isRevealed.value = false
    }
  }, { threshold: 0.1 })
  if (sectionRef.value) observer.observe(sectionRef.value)
})

const statusDot: Record<string, string> = {
  'Tercapai':      'bg-g-500',
  'Dalam Proses':  'bg-blue-500',
  'Belum Dimulai': 'bg-n-300',
  'Direncanakan':  'bg-amber-400',
}

const sdgColors = [
  '#e5243b', '#dda63a', '#4c9f38', '#c5192d', '#ff3a21', '#26bde2', 
  '#fcc30b', '#a21942', '#fd6925', '#dd1367', '#fd9d24', '#bf8b2e', 
  '#3f7e44', '#0a97d9', '#56c02b', '#00689d', '#19486a', '#00689d'
]
const getSdgColor = (sdg: any) => sdg.warna || sdgColors[sdg.no - 1] || '#475569'
</script>

<template>
  <section ref="sectionRef" id="sdgs" class="py-24 bg-n-50 border-y border-n-200">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 reveal">
        <div>
          <p class="section-label mb-3">Pembangunan Berkelanjutan</p>
          <h2 class="section-title">SDGs Desa</h2>
          <p class="section-desc mt-3">18 tujuan pembangunan berkelanjutan periode 2026–2031</p>
        </div>
        <!-- Legend -->
        <div class="flex flex-wrap gap-3">
          <div v-for="[status, cls] in Object.entries(statusDot)" :key="status" class="flex items-center gap-1.5">
            <div :class="['w-2 h-2 rounded-full', cls]" />
            <span class="text-xs text-n-500 font-medium">{{ status }}</span>
          </div>
        </div>
      </div>

      <!-- SDGs Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 reveal reveal-delay-200">
        <div
          v-for="sdg in globalState.sdgs"
          :key="sdg.no"
          class="card p-4 flex items-center gap-4 hover:shadow-sm transition-shadow"
        >
          <!-- Number badge -->
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold shrink-0"
            :style="{ backgroundColor: getSdgColor(sdg) }"
          >
            {{ sdg.no }}
          </div>

          <!-- Info -->
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-n-800 truncate">{{ sdg.judul }}</p>
            <div class="flex items-center gap-3 mt-2">
              <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-1000 ease-out"
                  :style="{ width: isRevealed ? `${sdg.persen}%` : '0%', backgroundColor: getSdgColor(sdg) }"
                ></div>
              </div>
              <span class="text-xs font-bold text-gray-500 tabular-nums w-8 text-right">
                {{ isRevealed ? sdg.persen : 0 }}%
              </span>
            </div>
          </div>

          <!-- Status dot -->
          <div :class="['w-2 h-2 rounded-full shrink-0', statusDot[sdg.status]]" :title="sdg.status" />
        </div>
      </div>
    </div>
  </section>
</template>
