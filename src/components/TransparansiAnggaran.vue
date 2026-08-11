<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Info } from '@lucide/vue'
import { globalState } from '../stores/dataStore'
import { useScrollReveal } from '../composables/useScrollReveal'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const isRevealed = ref(false)
const displayTotal = ref(0)
const apbdes = computed(() => globalState.apbdes)
const total = computed(() => apbdes.value.reduce((s: number, a: any) => s + a.nilai, 0))

function easeOut(t: number) { return 1 - Math.pow(1 - t, 3) }

let observer: IntersectionObserver | null = null
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !isRevealed.value) {
      isRevealed.value = true
      // Animate total
      const duration = 1500
      const start = performance.now()
      const target = total.value
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1)
        displayTotal.value = Math.round(target * easeOut(p))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    } else if (!entries[0].isIntersecting) {
      isRevealed.value = false
      displayTotal.value = 0
    }
  }, { threshold: 0.2 })
  if (sectionRef.value) observer.observe(sectionRef.value)
})

function fmt(val: number): string {
  return `Rp ${(val / 1_000_000).toFixed(0)} Jt`
}

function displayPct(val: number): string {
  if (total.value === 0) return '0%'
  const actualRatio = val / total.value
  const displayRatio = (displayTotal.value / total.value) * actualRatio
  return (displayRatio * 100).toFixed(1) + '%'
}

// Build donut
const radius = 80
const cx = 100
const cy = 100

interface Slice { d: string; color: string; label: string; nilai: number }

const displaySlices = computed<Slice[]>(() => {
  if (!isRevealed.value || !apbdes.value.length || total.value === 0) return []
  let cum = 0
  return apbdes.value.map((item: any) => {
    const p = item.nilai / total.value
    const currentP = p * (displayTotal.value / total.value)
    const a0 = cum * 2 * Math.PI - Math.PI / 2
    const a1 = (cum + currentP - 0.008) * 2 * Math.PI - Math.PI / 2
    const lg = currentP > 0.5 ? 1 : 0
    const r = 48
    const d = currentP <= 0 ? '' : [
      `M ${cx + radius * Math.cos(a0)} ${cy + radius * Math.sin(a0)}`,
      `A ${radius} ${radius} 0 ${lg} 1 ${cx + radius * Math.cos(a1)} ${cy + radius * Math.sin(a1)}`,
      `L ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`,
      `A ${r} ${r} 0 ${lg} 0 ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)}`,
      'Z',
    ].join(' ')
    cum += currentP
    return { d, color: item.warna, label: item.label, nilai: item.nilai }
  })
})
</script>

<template>
  <section ref="sectionRef" id="anggaran" class="py-24 bg-n-0">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Header -->
      <div class="mb-12 reveal">
        <p class="section-label mb-3">Transparansi Publik</p>
        <h2 class="section-title mb-1">Anggaran APBDes 2026</h2>
        <hr class="divider w-12 mt-4" />
      </div>

      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Donut chart -->
        <div class="flex flex-col items-center gap-4 reveal reveal-zoom">
          <svg width="200" height="200" viewBox="0 0 200 200" class="drop-shadow-sm">
            <path
              v-for="s in displaySlices"
              :key="s.label"
              :d="s.d"
              :fill="s.color"
              stroke="white"
              stroke-width="2"
            />
            <text x="100" y="95" text-anchor="middle" fill="#303030" font-size="10" font-weight="600" font-family="Inter, sans-serif">Total</text>
            <text x="100" y="110" text-anchor="middle" fill="#707070" font-size="8.5" font-family="Inter, sans-serif">APBDes 2026</text>
          </svg>
          <div class="text-center">
            <p class="text-xs text-n-400 font-medium mb-0.5">Total Anggaran</p>
            <p class="font-display font-bold text-2xl text-n-900 tabular-nums">Rp {{ (displayTotal / 1_000_000).toFixed(0) }} Juta</p>
          </div>
        </div>

        <!-- Bar list -->
        <div class="space-y-5 reveal reveal-right reveal-delay-200">
          <div v-for="item in apbdes" :key="item.label">
            <div class="flex items-center justify-between mb-1.5">
              <div class="flex items-center gap-2">
                <div class="w-2.5 h-2.5 rounded-sm shrink-0" :style="{ backgroundColor: item.warna }" />
                <span class="text-sm font-medium text-n-700">{{ item.label }}</span>
              </div>
              <div class="flex items-center gap-3">
                <span class="text-xs text-n-400 tabular-nums w-8 text-right">{{ displayPct(item.nilai) }}</span>
                <span class="text-sm font-bold text-n-800 tabular-nums w-24 text-right">{{ fmt(item.nilai * (displayTotal / total)) }}</span>
              </div>
            </div>
            <div class="progress-track">
              <div class="progress-fill" :style="{ width: displayPct(item.nilai), backgroundColor: item.warna }" />
            </div>
          </div>
        </div>
      </div>

      <!-- Note -->
      <div class="mt-10 flex items-start gap-3 p-4 card-tinted rounded-xl">
        <Info :size="16" class="text-g-500 shrink-0 mt-0.5" />
        <p class="text-sm text-n-500 leading-relaxed">
          Data anggaran berdasarkan RPJM Gampong Rambong Lop 2026–2031.
          Untuk data APBDes resmi per tahun, hubungi Kantor Gampong.
        </p>
      </div>
    </div>
  </section>
</template>
