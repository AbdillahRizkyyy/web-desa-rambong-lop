<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { MapPin, Navigation, Layers } from '@lucide/vue'
import { namaGampong } from '../data/rpjm'
import { useScrollReveal } from '../composables/useScrollReveal'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)

const LAT = 5.0265
const LNG = 97.7312

const mapContainer = ref<HTMLDivElement | null>(null)

onMounted(async () => {
  const L = (await import('leaflet')).default

  const map = L.map(mapContainer.value!, {
    center: [LAT, LNG],
    zoom: 14,
    zoomControl: true,
  })

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  }).addTo(map)

  const icon = L.divIcon({
    html: `<div style="
      width:36px;height:36px;border-radius:50% 50% 50% 0;
      background:#2d5732;border:2px solid #1e3b22;
      transform:rotate(-45deg);box-shadow:0 2px 8px rgba(0,0,0,0.25);
      display:flex;align-items:center;justify-content:center;">
      <div style="transform:rotate(45deg);width:8px;height:8px;background:white;border-radius:50%;"></div>
    </div>`,
    className: '',
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -40],
  })

  L.marker([LAT, LNG], { icon })
    .addTo(map)
    .bindPopup(`<strong style="font-size:13px;color:#1e3b22">${namaGampong}</strong><br><span style="font-size:11px;color:#666">Kecamatan Madat, Aceh Timur</span>`)
    .openPopup()
})
</script>

<template>
  <section ref="sectionRef" id="peta" class="py-24 bg-n-50 border-y border-n-200">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Header -->
      <div class="mb-10 reveal">
        <p class="section-label mb-3">Lokasi</p>
        <h2 class="section-title mb-1">Peta Gampong</h2>
        <p class="section-desc mt-3">Gampong Rambong Lop terletak di Kecamatan Madat, ±40 km dari Kota Idi sebagai ibu kota Kabupaten Aceh Timur.</p>
      </div>

      <div class="grid lg:grid-cols-3 gap-6 items-start">
        <!-- Meta cards -->
        <div class="space-y-3 reveal reveal-left">
          <div
            v-for="info in [
              { Icon: Navigation, label: 'Koordinat', value: `${LAT}°N, ${LNG}°E` },
              { Icon: MapPin, label: 'Kecamatan', value: 'Madat' },
              { Icon: Layers, label: 'Kabupaten', value: 'Aceh Timur' },
            ]"
            :key="info.label"
            class="card p-4 flex items-center gap-4"
          >
            <div class="icon-box shrink-0"><component :is="info.Icon" :size="16" /></div>
            <div>
              <p class="text-xs text-n-400 font-semibold uppercase tracking-wide">{{ info.label }}</p>
              <p class="text-sm font-semibold text-n-800 mt-0.5">{{ info.value }}</p>
            </div>
          </div>
        </div>

        <!-- Map -->
        <div class="lg:col-span-2 card overflow-hidden reveal reveal-right reveal-delay-200" style="height: 380px;">
          <div ref="mapContainer" class="w-full h-full" />
        </div>
      </div>
    </div>
  </section>
</template>
