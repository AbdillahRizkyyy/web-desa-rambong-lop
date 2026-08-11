<script setup lang="ts">
import { ArrowDown, MapPin, Calendar } from '@lucide/vue'
import { namaGampong, kecamatan, kabupaten, periodePemerintahan } from '../data/rpjm'

defineEmits<{ (e: 'scroll-to', id: string): void }>()
</script>

<template>
  <section
    id="beranda"
    class="relative min-h-screen flex flex-col justify-center bg-n-0 pt-24 pb-16 overflow-hidden"
  >
    <!-- Minimal grid background -->
    <div
      class="absolute inset-0 pointer-events-none"
      style="
        background-image:
          linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px);
        background-size: 48px 48px;
      "
    />
    <!-- Soft green wash — bottom left -->
    <div
      class="absolute bottom-0 left-0 w-2/3 h-2/3 pointer-events-none"
      style="background: radial-gradient(ellipse at 0% 100%, rgba(74,138,81,0.07) 0%, transparent 70%);"
    />

    <div class="max-w-5xl mx-auto px-6 relative z-10">
      <!-- Label pill -->
      <div class="flex items-center gap-2 mb-8 animate-fade-in">
        <span class="section-label">{{ kecamatan }} · {{ kabupaten }}</span>
      </div>

      <!-- Headline -->
      <h1
        class="font-display font-bold text-n-900 leading-none mb-6 animate-fade-up"
        style="font-size: clamp(2.8rem, 6vw, 5.5rem); animation-delay: 0.05s;"
      >
        {{ namaGampong }}
      </h1>

      <!-- Sub -->
      <p
        class="text-n-500 text-lg sm:text-xl mb-10 max-w-xl leading-relaxed animate-fade-up"
        style="animation-delay: 0.12s;"
      >
        Transparansi, kemandirian, dan kesejahteraan masyarakat melalui
        perencanaan pembangunan yang terukur dan berkelanjutan.
      </p>

      <!-- Meta info -->
      <div
        class="flex flex-wrap items-center gap-4 mb-10 animate-fade-up"
        style="animation-delay: 0.18s;"
      >
        <div class="flex items-center gap-1.5 text-n-400 text-sm">
          <MapPin :size="14" class="text-g-500" />
          Kecamatan Madat, Kab. Aceh Timur
        </div>
        <div class="w-px h-4 bg-n-200" />
        <div class="flex items-center gap-1.5 text-n-400 text-sm">
          <Calendar :size="14" class="text-g-500" />
          RPJM Periode {{ periodePemerintahan }}
        </div>
      </div>

      <!-- CTAs -->
      <div
        class="flex flex-wrap gap-3 animate-fade-up"
        style="animation-delay: 0.22s;"
      >
        <button @click="$emit('scroll-to', 'profil')" class="btn-primary">
          Profil Gampong
          <ArrowDown :size="15" />
        </button>
        <button @click="$emit('scroll-to', 'program')" class="btn-outline">
          Program RPJM
        </button>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-fade-in" style="animation-delay: 0.6s;">
      <span class="text-xs text-n-300 font-medium tracking-wider uppercase">Scroll</span>
      <div class="w-px h-8 bg-gradient-to-b from-n-300 to-transparent" />
    </div>
  </section>
</template>
