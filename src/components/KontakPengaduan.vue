<script setup lang="ts">
import { ref, computed } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)
import { MapPin, Clock, Phone, Mail, Send, Share2, Camera, Play, CheckCircle2 } from '@lucide/vue'
import { supabase } from '../lib/supabase'
import { globalState } from '../stores/dataStore'

interface FormData { nama: string; telepon: string; jenis: string; pesan: string }

const form = ref<FormData>({ nama: '', telepon: '', jenis: '', pesan: '' })
const terkirim = ref(false)
const loading = ref(false)
const errors = ref<Partial<FormData>>({})
const submitError = ref('')

const jenisOptions = [
  'Informasi Umum', 'Pengaduan Layanan', 'Usulan Pembangunan',
  'Permohonan Surat', 'Lainnya',
]

const kontakItems = computed(() => [
  { Icon: MapPin, label: 'Alamat', value: globalState.profil?.alamat || '-' },
  { Icon: Clock,  label: 'Jam Pelayanan', value: globalState.profil?.jam_pelayanan || '-' },
  { Icon: Phone,  label: 'Telepon', value: globalState.profil?.telepon || '-' },
  { Icon: Mail,   label: 'Email', value: globalState.profil?.email || '-' },
])

const socialLinks = computed(() => [
  { Icon: Share2, label: 'Facebook', url: globalState.profil?.facebook || '#' },
  { Icon: Camera, label: 'Instagram', url: globalState.profil?.instagram || '#' },
  { Icon: Play,   label: 'YouTube', url: globalState.profil?.youtube || '#' },
])

function validate(): boolean {
  errors.value = {}
  if (!form.value.nama.trim()) {
    errors.value.nama = 'Nama wajib diisi'
  } else if (form.value.nama.length > 100) {
    errors.value.nama = 'Nama maksimal 100 karakter'
  }

  const telpRegex = /^[0-9+\- ]{9,20}$/
  if (!form.value.telepon.trim()) {
    errors.value.telepon = 'Nomor telepon wajib diisi'
  } else if (!telpRegex.test(form.value.telepon)) {
    errors.value.telepon = 'Nomor telepon tidak valid'
  }

  if (!form.value.jenis) {
    errors.value.jenis = 'Pilih jenis pengaduan'
  } else if (form.value.jenis.length > 50) {
    errors.value.jenis = 'Jenis pengaduan tidak valid'
  }

  if (!form.value.pesan.trim()) {
    errors.value.pesan = 'Pesan wajib diisi'
  } else if (form.value.pesan.length > 1000) {
    errors.value.pesan = 'Pesan maksimal 1000 karakter'
  }

  return Object.keys(errors.value).length === 0
}

async function handleSubmit() {
  if (!validate()) return
  loading.value = true
  submitError.value = ''
  
  const { error } = await supabase.from('pengaduan').insert([
    {
      nama: form.value.nama,
      telepon: form.value.telepon,
      jenis: form.value.jenis,
      pesan: form.value.pesan
    }
  ])
  
  loading.value = false
  if (error) {
    submitError.value = 'Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.'
    console.error(error)
    return
  }
  
  terkirim.value = true
  form.value = { nama: '', telepon: '', jenis: '', pesan: '' }
}
</script>

<template>
  <section ref="sectionRef" id="kontak" class="py-24 bg-n-0">
    <div class="max-w-5xl mx-auto px-6">

      <!-- Header -->
      <div class="mb-12 reveal">
        <p class="section-label mb-3">Layanan</p>
        <h2 class="section-title mb-1">Kontak & Pengaduan</h2>
        <hr class="divider w-12 mt-4" />
      </div>

      <div class="grid lg:grid-cols-2 gap-12">
        <!-- Info -->
        <div class="reveal reveal-left">
          <div class="space-y-4 mb-8">
            <div
              v-for="k in kontakItems"
              :key="k.label"
              class="flex items-start gap-4 py-4 border-b border-n-100 last:border-0"
            >
              <div class="icon-box mt-0.5 shrink-0"><component :is="k.Icon" :size="16" /></div>
              <div>
                <p class="text-xs font-semibold text-n-400 uppercase tracking-wide mb-0.5">{{ k.label }}</p>
                <p class="text-sm font-medium text-n-700">{{ k.value }}</p>
              </div>
            </div>
          </div>

          <!-- Social -->
          <div>
            <p class="text-xs font-semibold text-n-400 uppercase tracking-wide mb-4">Media Sosial</p>
            <div class="flex gap-2">
              <a
                v-for="sm in socialLinks"
                :key="sm.label"
                :href="sm.url"
                target="_blank"
                rel="noopener noreferrer"
                :title="sm.label"
                class="w-9 h-9 rounded-lg border border-n-200 flex items-center justify-center text-n-400 hover:text-g-600 hover:border-g-300 transition-colors"
              >
                <component :is="sm.Icon" :size="16" />
              </a>
            </div>
          </div>
        </div>

        <!-- Form -->
        <div class="reveal reveal-right reveal-delay-200">
          <transition name="fade-swap" mode="out-in">
            <!-- Success -->
            <div v-if="terkirim" class="card p-10 text-center">
              <CheckCircle2 :size="40" class="text-g-500 mx-auto mb-4" />
              <h3 class="font-display font-bold text-n-800 text-lg mb-2">Pesan Terkirim</h3>
              <p class="text-n-500 text-sm mb-6">Terima kasih. Perangkat desa akan menghubungi Anda segera.</p>
              <button @click="terkirim = false" class="btn-outline text-sm">Kirim Pesan Lagi</button>
            </div>

            <!-- Form -->
            <form v-else @submit.prevent="handleSubmit" class="card p-6 space-y-4">
              <h3 class="font-display font-semibold text-n-800 text-base mb-2">Form Pengaduan</h3>

              <div>
                <label class="block text-xs font-semibold text-n-600 mb-1.5">Nama Lengkap *</label>
                <input
                  v-model="form.nama"
                  id="nama-pengadu"
                  type="text"
                  placeholder="Nama lengkap"
                  maxlength="100"
                  :class="['input-field', { 'error': errors.nama }]"
                />
                <p v-if="errors.nama" class="text-red-500 text-xs mt-1">{{ errors.nama }}</p>
              </div>

              <div>
                <label class="block text-xs font-semibold text-n-600 mb-1.5">No. Telepon *</label>
                <input
                  v-model="form.telepon"
                  id="telepon-pengadu"
                  type="tel"
                  placeholder="08xxxxxxxxxx"
                  maxlength="20"
                  :class="['input-field', { 'error': errors.telepon }]"
                />
                <p v-if="errors.telepon" class="text-red-500 text-xs mt-1">{{ errors.telepon }}</p>
              </div>

              <div>
                <label class="block text-xs font-semibold text-n-600 mb-1.5">Jenis Pengaduan *</label>
                <select
                  v-model="form.jenis"
                  id="jenis-pengaduan"
                  :class="['input-field', { 'error': errors.jenis }]"
                >
                  <option value="">-- Pilih jenis --</option>
                  <option v-for="opt in jenisOptions" :key="opt" :value="opt">{{ opt }}</option>
                </select>
                <p v-if="errors.jenis" class="text-red-500 text-xs mt-1">{{ errors.jenis }}</p>
              </div>

              <div>
                <label class="block text-xs font-semibold text-n-600 mb-1.5">Pesan *</label>
                <textarea
                  v-model="form.pesan"
                  id="pesan-pengaduan"
                  rows="4"
                  placeholder="Tuliskan pesan atau pengaduan Anda di sini..."
                  maxlength="1000"
                  :class="['input-field resize-none', { 'error': errors.pesan }]"
                />
                <p v-if="errors.pesan" class="text-red-500 text-xs mt-1">{{ errors.pesan }}</p>
              </div>

              <button
                id="submit-pengaduan"
                type="submit"
                :disabled="loading"
                class="btn-primary w-full justify-center"
              >
                <span v-if="loading">Mengirim…</span>
                <template v-else>
                  Kirim Pengaduan
                  <Send :size="14" />
                </template>
              </button>
            </form>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-swap-enter-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.fade-swap-leave-active { transition: opacity 0.15s ease; }
.fade-swap-enter-from   { opacity: 0; transform: translateY(8px); }
.fade-swap-leave-to     { opacity: 0; }
</style>
