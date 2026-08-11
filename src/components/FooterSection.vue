<script setup lang="ts">
import { Leaf, Share2, Camera, Play } from '@lucide/vue'
import { globalState } from '../stores/dataStore'

const navLinks = [
  { id: 'beranda',     label: 'Beranda' },
  { id: 'profil',      label: 'Profil Gampong' },
  { id: 'visi-misi',   label: 'Visi & Misi' },
  { id: 'peta',        label: 'Peta Desa' },
  { id: 'pemerintahan',label: 'Pemerintahan' },
  { id: 'potensi',     label: 'Potensi' },
  { id: 'program',     label: 'Program RPJM' },
  { id: 'sdgs',        label: 'SDGs Desa' },
  { id: 'anggaran',    label: 'Anggaran' },
  { id: 'galeri',      label: 'Galeri & Berita' },
  { id: 'kontak',      label: 'Kontak' },
]

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-g-900 border-t border-g-800">
    <div class="max-w-5xl mx-auto px-6 py-14">
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <!-- Brand -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-2.5 mb-5">
            <img v-if="globalState.profil?.logo_url" :src="globalState.profil.logo_url" alt="Logo" class="h-9 w-auto object-contain shrink-0" />
            <div v-else class="w-8 h-8 rounded-lg bg-g-600 flex items-center justify-center shrink-0">
              <Leaf :size="16" color="white" />
            </div>
            <div>
              <p class="font-display font-bold text-white text-sm">Gampong Rambong Lop</p>
              <p class="text-g-400 text-xs">Kecamatan Madat, Aceh Timur</p>
            </div>
          </div>
          <p class="text-g-400 text-sm leading-relaxed max-w-xs">
            Mewujudkan gampong yang transparan, mandiri, dan sejahtera untuk masyarakat Rambong Lop yang lebih baik.
          </p>
          <div class="flex gap-2 mt-6">
            <a
              v-for="sm in [{ Icon: Share2 }, { Icon: Camera }, { Icon: Play }]"
              :key="sm.Icon.name"
              href="#"
              class="w-8 h-8 rounded-lg bg-g-800 border border-g-700 flex items-center justify-center text-g-400 hover:text-white hover:border-g-500 transition-colors"
            >
              <component :is="sm.Icon" :size="14" />
            </a>
          </div>
        </div>

        <!-- Nav col 1 -->
        <div>
          <p class="text-xs font-bold text-g-500 uppercase tracking-wider mb-5">Halaman</p>
          <ul class="space-y-2.5">
            <li v-for="link in navLinks.slice(0, 6)" :key="link.id">
              <button
                @click="scrollTo(link.id)"
                class="text-g-400 text-sm hover:text-white transition-colors cursor-pointer"
              >
                {{ link.label }}
              </button>
            </li>
          </ul>
        </div>

        <!-- Nav col 2 -->
        <div>
          <p class="text-xs font-bold text-g-500 uppercase tracking-wider mb-5">Layanan</p>
          <ul class="space-y-2.5">
            <li v-for="link in navLinks.slice(6)" :key="link.id">
              <button
                @click="scrollTo(link.id)"
                class="text-g-400 text-sm hover:text-white transition-colors cursor-pointer"
              >
                {{ link.label }}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="pt-6 border-t border-g-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="text-g-500 text-xs">© {{ year }} Gampong Rambong Lop · Kecamatan Madat, Kabupaten Aceh Timur</p>
        <div class="flex items-center gap-2 ">
          <img src="/logo-unsam.webp" alt="Logo unsam" class="h-6 w-auto opacity-70 hover:opacity-100 transition-opacity" @error="$event.target.style.display='none'" />
          <img src="/Logo-KKN.png" alt="Logo KKN" class="h-6 w-auto opacity-70 hover:opacity-100 transition-opacity" @error="$event.target.style.display='none'" />
          <p class="text-g-600 text-xs font-medium">KKN UNSAM 2026 KEL. 23</p>
        </div>
      </div>
    </div>
  </footer>
</template>
