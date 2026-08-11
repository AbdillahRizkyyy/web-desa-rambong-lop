<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { Users, Home, Briefcase, Map } from '@lucide/vue'
import { globalState } from '../stores/dataStore'
import { useScrollReveal } from '../composables/useScrollReveal'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const statIcons = [Users, Home, Briefcase, Map]
const displayValues = ref<number[]>([])
const hasAnimated = ref(false)

// Initialize displayValues when data loads
watch(
  () => globalState.statistik,
  (newVal) => {
    if (newVal.length > 0 && displayValues.value.length === 0) {
      displayValues.value = newVal.map(() => 0)
    }
  },
  { immediate: true }
)

function easeOut(t: number) { return 1 - Math.pow(1 - t, 3) }

function animateCounters() {
  if (hasAnimated.value || globalState.statistik.length === 0) return
  hasAnimated.value = true
  const duration = 1800
  const start = performance.now()
  const tick = (now: number) => {
    const p = Math.min((now - start) / duration, 1)
    globalState.statistik.forEach((s: any, i: number) => {
      displayValues.value[i] = Math.round(s.value * easeOut(p))
    })
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

let observer: IntersectionObserver | null = null
onMounted(() => {
  observer = new IntersectionObserver(e => { if (e[0].isIntersecting) animateCounters() }, { threshold: 0.3 })
  const el = document.getElementById('statistik')
  if (el) observer.observe(el)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section ref="sectionRef" id="statistik" class="py-16 border-b border-n-200 bg-n-50">
    <div class="max-w-5xl mx-auto px-6">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-px bg-n-200 rounded-xl overflow-hidden shadow-xs">
        <div
          v-for="(stat, i) in globalState.statistik"
          :key="stat.label"
          class="bg-n-0 px-8 py-8 flex flex-col gap-3 reveal"
        >
          <div class="icon-box">
            <component :is="statIcons[i]" :size="18" />
          </div>
          <div>
            <p class="font-display font-bold text-3xl text-n-900 leading-none tabular-nums">
              {{ (displayValues[i] ?? 0).toLocaleString('id-ID') }}
              <span class="text-lg font-semibold text-n-400 ml-0.5">{{ stat.unit }}</span>
            </p>
            <p class="text-sm text-n-500 mt-1 font-medium">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
