<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import {
  HardHat, HeartPulse, BookOpen, TrendingUp, Music,
  CheckCircle2, Circle, Clock
} from '@lucide/vue'
import { globalState } from '../stores/dataStore'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const aktivBidang = ref('')

watchEffect(() => {
  if (!aktivBidang.value && globalState.program?.length > 0) {
    aktivBidang.value = globalState.program[0].id
  }
})

const bidangAktif = computed(() => globalState.program.find((b: any) => b.id === aktivBidang.value))

const bidangIcons: Record<string, any> = {
  infrastruktur:   HardHat,
  kesehatan:       HeartPulse,
  pendidikan:      BookOpen,
  ekonomi:         TrendingUp,
  'sosial-budaya': Music,
}

const statusConfig: Record<string, { icon: any; class: string; label: string }> = {
  Berjalan:     { icon: Clock,        class: 'text-blue-600 bg-blue-50',   label: 'Berjalan' },
  Direncanakan: { icon: Circle,       class: 'text-n-400 bg-n-100',        label: 'Direncanakan' },
  Selesai:      { icon: CheckCircle2, class: 'text-g-600 bg-g-50',         label: 'Selesai' },
}
</script>

<template>
  <section ref="sectionRef" id="program" class="py-24 bg-n-0">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Header -->
      <div class="mb-12 reveal">
        <p class="section-label mb-3">RPJM 2026–2031</p>
        <h2 class="section-title mb-1">Program Pembangunan</h2>
        <hr class="divider w-12 mt-4" />
      </div>

      <div class="grid lg:grid-cols-4 gap-8">
        <!-- Sidebar -->
        <div class="space-y-1 reveal reveal-left">
          <button
            v-for="b in globalState.program"
            :key="b.id"
            @click="aktivBidang = b.id"
            :class="[
              'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold text-left transition-all cursor-pointer',
              aktivBidang === b.id
                ? 'bg-g-800 text-white'
                : 'text-n-600 hover:bg-n-50 hover:text-n-800',
            ]"
          >
            <component :is="bidangIcons[b.id]" :size="16" class="shrink-0" />
            {{ b.nama }}
          </button>
        </div>

        <!-- Content -->
        <div class="lg:col-span-3 reveal reveal-right reveal-delay-200">
          <transition name="slide-x" mode="out-in">
            <div v-if="bidangAktif" :key="bidangAktif.id">
              <!-- Bidang header -->
              <div class="flex items-center gap-3 pb-5 mb-5 border-b border-n-200">
                <div class="w-10 h-10 rounded-lg bg-g-700 text-white flex items-center justify-center">
                  <component :is="bidangIcons[bidangAktif.id]" :size="18" />
                </div>
                <div>
                  <h3 class="font-display font-bold text-n-800 text-lg">{{ bidangAktif.nama }}</h3>
                  <p class="text-xs text-n-400 mt-0.5">{{ (bidangAktif.items || bidangAktif.programs || []).length }} program kegiatan</p>
                </div>
              </div>

              <!-- Programs list -->
              <div class="space-y-3">
                <div
                  v-for="(prog, i) in (bidangAktif.items || bidangAktif.programs || [])"
                  :key="prog.judul"
                  class="flex items-start gap-4 p-4 rounded-xl border border-n-100 hover:border-n-200 hover:shadow-xs transition-all"
                >
                  <span class="text-xs font-bold text-n-300 tabular-nums mt-0.5 w-6 shrink-0">{{ String(Number(i) + 1).padStart(2, '0') }}</span>
                  <div class="flex-1 min-w-0">
                    <p class="font-semibold text-n-800 text-sm mb-0.5">{{ prog.judul }}</p>
                    <p class="text-xs text-n-500 leading-relaxed">{{ prog.deskripsi }}</p>
                  </div>
                  <div :class="['flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold shrink-0', statusConfig[prog.status]?.class ?? 'text-n-400 bg-n-100']">
                    <component :is="statusConfig[prog.status]?.icon ?? Circle" :size="10" />
                    {{ prog.status }}
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.slide-x-enter-active { transition: all 0.25s ease-out; }
.slide-x-leave-active { transition: all 0.15s ease-in; }
.slide-x-enter-from  { opacity: 0; transform: translateX(16px); }
.slide-x-leave-to    { opacity: 0; transform: translateX(-16px); }
</style>
