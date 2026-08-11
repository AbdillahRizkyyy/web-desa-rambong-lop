<script setup lang="ts">
import { ref, computed } from 'vue'
import { Wheat, TreePine, Fish, Factory, Cookie, ShoppingBag, HandCoins, Egg } from '@lucide/vue'
import { globalState } from '../stores/dataStore'
import { useScrollReveal } from '../composables/useScrollReveal'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

type Kategori = 'Semua' | 'Pertanian' | 'Ekonomi' | 'Industri' | 'Perikanan'
const filterAktif = ref<Kategori>('Semua')

const kategoriList: Kategori[] = ['Semua', 'Pertanian', 'Ekonomi', 'Industri', 'Perikanan']

const potensiIcons: Record<string, any> = {
  'Pertanian Padi':              Wheat,
  'Perkebunan Karet':            TreePine,
  'Perikanan Darat':             Fish,
  'Kerajinan Anyaman Purun':     Factory,
  'Industri Makanan':            Cookie,
  'BUMDes Sinar Jeumpa':         ShoppingBag,
  'Koperasi Merah Putih Syariah':HandCoins,
  'Peternakan':                  Egg,
}

const kategoriColors: Record<string, string> = {
  Pertanian:  'bg-g-100 text-g-700 border-g-200',
  Ekonomi:    'bg-amber-50 text-amber-700 border-amber-200',
  Industri:   'bg-orange-50 text-orange-700 border-orange-200',
  Perikanan:  'bg-blue-50 text-blue-700 border-blue-200',
}

const potensiFiltered = computed(() =>
  filterAktif.value === 'Semua'
    ? globalState.potensi
    : globalState.potensi.filter((p: any) => p.kategori === filterAktif.value)
)
</script>

<template>
  <section ref="sectionRef" id="potensi" class="py-24 bg-n-50 border-y border-n-200">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 reveal">
        <div>
          <p class="section-label mb-3">Kekayaan Desa</p>
          <h2 class="section-title">Potensi & Ekonomi</h2>
        </div>
        <!-- Filters -->
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="kat in kategoriList"
            :key="kat"
            @click="filterAktif = kat"
            :class="[
              'px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer',
              filterAktif === kat
                ? 'bg-g-700 text-white border-g-700'
                : 'bg-n-0 text-n-500 border-n-200 hover:border-n-300 hover:text-n-700',
            ]"
          >
            {{ kat }}
          </button>
        </div>
      </div>

      <!-- Grid -->
      <transition-group
        name="fade-list"
        tag="div"
        class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div
          v-for="(item, i) in potensiFiltered"
          :key="item.judul"
          class="card p-5 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200 reveal reveal-zoom"
          :style="{ transitionDelay: `${i * 75}ms` }"
        >
          <div class="flex items-start justify-between">
            <div class="icon-box">
              <component :is="potensiIcons[item.judul] || Wheat" :size="18" />
            </div>
            <span :class="['badge border text-xs', kategoriColors[item.kategori]]">
              {{ item.kategori }}
            </span>
          </div>
          <div>
            <h3 class="font-semibold text-n-800 text-sm mb-1.5 leading-snug">{{ item.judul }}</h3>
            <p class="text-n-500 text-xs leading-relaxed">{{ item.deskripsi }}</p>
          </div>
        </div>
      </transition-group>
    </div>
  </section>
</template>

<style scoped>
.fade-list-enter-active { transition: all 0.25s ease; }
.fade-list-leave-active { transition: all 0.15s ease; position: absolute; }
.fade-list-enter-from   { opacity: 0; transform: scale(0.96); }
.fade-list-leave-to     { opacity: 0; transform: scale(0.96); }
</style>
