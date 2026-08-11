<script setup lang="ts">
import { ArrowUp } from '@lucide/vue'
import { ref, onMounted, onUnmounted } from 'vue'
import { isLoading, fetchAllData } from '../stores/dataStore'

import NavBar from '../components/NavBar.vue'
import HeroSection from '../components/HeroSection.vue'
import StatistikDesa from '../components/StatistikDesa.vue'
import ProfilDesa from '../components/ProfilDesa.vue'
import VisiMisi from '../components/VisiMisi.vue'
import PetaDesa from '../components/PetaDesa.vue'
import Pemerintahan from '../components/Pemerintahan.vue'
import PotensiEkonomi from '../components/PotensiEkonomi.vue'
import ProgramRPJM from '../components/ProgramRPJM.vue'
import SDGsDesa from '../components/SDGsDesa.vue'
import TransparansiAnggaran from '../components/TransparansiAnggaran.vue'
import GaleriBerita from '../components/GaleriBerita.vue'
import KontakPengaduan from '../components/KontakPengaduan.vue'
import FooterSection from '../components/FooterSection.vue'
import SkeletonPage from '../components/SkeletonPage.vue'

const showBackTop = ref(false)

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function handleScroll() {
  showBackTop.value = window.scrollY > 500
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  fetchAllData()
})

onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <div class="min-h-screen bg-n-0">

    <!-- Skeleton while loading -->
    <SkeletonPage v-if="isLoading" />

    <!-- Main Content -->
    <div v-else>
      <NavBar />

      <main>
        <HeroSection @scroll-to="scrollToSection" />
        <StatistikDesa />
        <ProfilDesa />
        <VisiMisi />
        <PetaDesa />
        <Pemerintahan />
        <PotensiEkonomi />
        <ProgramRPJM />
        <SDGsDesa />
        <TransparansiAnggaran />
        <GaleriBerita />
        <KontakPengaduan />
      </main>

      <FooterSection />

      <!-- Back to top -->
      <transition
        enter-active-class="transition-all duration-200"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-150"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-2"
      >
        <button
          v-if="showBackTop"
          id="back-to-top"
          @click="scrollToSection('beranda')"
          class="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-lg bg-g-700 text-white flex items-center justify-center shadow-md hover:bg-g-800 transition-colors"
          title="Kembali ke atas"
        >
          <ArrowUp :size="18" />
        </button>
      </transition>
    </div>
  </div>
</template>
