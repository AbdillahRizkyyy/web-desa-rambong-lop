<script setup lang="ts">
import { ref, computed } from 'vue'
import { Target, Check } from '@lucide/vue'
import { globalState } from '../stores/dataStore'
import { useScrollReveal } from '../composables/useScrollReveal'
import { periodePemerintahan } from '../data/rpjm'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const profil = computed(() => globalState.profil)
const misi = computed(() => profil.value?.misi ?? [])

const pillars = ['Transparan', 'Mandiri', 'Sejahtera', 'Jujur', 'Amanah']
</script>

<template>
  <section ref="sectionRef" id="visi-misi" class="py-24 bg-g-800">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Header -->
      <div class="mb-14 reveal">
        <p class="text-g-300 text-xs font-bold uppercase tracking-widest mb-3">Visi & Misi · {{ periodePemerintahan }}</p>
        <h2
          class="font-display font-bold text-white leading-tight"
          style="font-size: clamp(1.75rem, 3.5vw, 2.75rem);"
        >
          Arah Pembangunan<br />Gampong Rambong Lop
        </h2>
      </div>

      <div class="grid lg:grid-cols-5 gap-8">
        <!-- Visi — spans 3 cols -->
        <div class="lg:col-span-3 reveal reveal-left">
          <div class="flex items-center gap-2.5 mb-5">
            <div class="icon-box-dark"><Target :size="18" /></div>
            <span class="text-g-300 text-xs font-bold uppercase tracking-wider">Visi</span>
          </div>

          <blockquote class="text-white text-lg sm:text-xl font-medium leading-relaxed border-l-2 border-g-500 pl-6 mb-8">
            {{ profil?.visi }}
          </blockquote>

          <!-- Pillars -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="p in pillars"
              :key="p"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-g-200 border border-g-600"
            >
              <Check :size="11" class="text-g-400" />
              {{ p }}
            </span>
          </div>
        </div>

        <!-- Misi — spans 2 cols -->
        <div class="lg:col-span-2 space-y-4">
          <p class="text-g-300 text-xs font-bold uppercase tracking-wider mb-6">Misi</p>
          <div
            v-for="(m, i) in misi"
            :key="i"
            class="flex items-start gap-4 py-4 border-t border-g-700 first:border-0 reveal reveal-right"
            :style="{ transitionDelay: `${150 + Number(i) * 100}ms` }"
          >
            <span class="text-g-500 font-bold font-display text-2xl leading-none tabular-nums shrink-0">
              {{ String(Number(i) + 1).padStart(2, '0') }}
            </span>
            <p class="text-g-200 text-sm leading-relaxed">
              <template v-if="m.includes(':')">
                <strong class="text-white font-semibold">{{ m.substring(0, m.indexOf(':') + 1) }}</strong>
                {{ m.substring(m.indexOf(':') + 1) }}
              </template>
              <template v-else>
                {{ m }}
              </template>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
