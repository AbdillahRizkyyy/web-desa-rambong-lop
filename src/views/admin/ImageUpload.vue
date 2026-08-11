<template>
  <div class="space-y-3">
    <!-- Preview area -->
    <div
      v-if="previewUrl"
      class="relative group rounded-xl overflow-hidden border border-gray-200 bg-gray-100"
    >
      <!-- Image with natural aspect ratio -->
      <img
        :src="previewUrl"
        alt="Preview"
        class="w-full h-auto max-h-64 object-contain block"
      />
      <!-- Hover overlay -->
      <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
        <button
          type="button"
          @click="triggerFileInput"
          class="bg-white text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer"
        >
          Ganti Foto
        </button>
        <button
          type="button"
          @click="clearImage"
          class="bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-red-600 transition cursor-pointer"
        >
          Hapus
        </button>
      </div>
    </div>

    <!-- Drop zone (when no image) -->
    <div
      v-else
      @click="triggerFileInput"
      @dragover.prevent="isDragging = true"
      @dragleave="isDragging = false"
      @drop.prevent="onDrop"
      :class="[
        'border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all py-10',
        isDragging ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-gray-50 hover:border-green-400 hover:bg-green-50/50',
      ]"
    >
      <div class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
        <UploadCloud class="w-5 h-5 text-gray-400" />
      </div>
      <div class="text-center">
        <p class="text-sm font-medium text-gray-700">Klik atau seret foto ke sini</p>
        <p class="text-xs text-gray-400 mt-0.5">JPG, PNG, WebP — maks. 5MB</p>
      </div>
    </div>

    <!-- Progress bar during upload -->
    <div v-if="uploading" class="space-y-1">
      <div class="flex justify-between text-xs text-gray-500">
        <span>Mengunggah...</span>
        <span>{{ uploadProgress }}%</span>
      </div>
      <div class="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          class="h-full bg-green-600 rounded-full transition-all duration-300"
          :style="{ width: uploadProgress + '%' }"
        />
      </div>
    </div>

    <!-- Error -->
    <p v-if="uploadError" class="text-xs text-red-500 flex items-center gap-1">
      <span>⚠</span> {{ uploadError }}
    </p>

    <!-- Hidden file input -->
    <input
      ref="fileInput"
      type="file"
      :accept="accept"
      class="hidden"
      @change="onFileSelected"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { UploadCloud } from '@lucide/vue'
import { supabase } from '../../lib/supabase'

const props = withDefaults(defineProps<{
  modelValue?: string
  bucket?: string
  folder?: string
  accept?: string
}>(), {
  bucket: 'images',
  folder: 'uploads',
  accept: 'image/jpeg,image/png,image/webp',
})

const emit = defineEmits<{ (e: 'update:modelValue', val: string): void }>()

const fileInput = ref<HTMLInputElement | null>(null)
const previewUrl = ref(props.modelValue || '')
const uploading = ref(false)
const uploadProgress = ref(0)
const uploadError = ref('')
const isDragging = ref(false)

watch(() => props.modelValue, (val) => {
  if (val !== previewUrl.value) previewUrl.value = val || ''
})

const triggerFileInput = () => fileInput.value?.click()

const clearImage = () => {
  previewUrl.value = ''
  emit('update:modelValue', '')
}

const onDrop = (e: DragEvent) => {
  isDragging.value = false
  const file = e.dataTransfer?.files?.[0]
  if (file) handleUpload(file)
}

const onFileSelected = (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) handleUpload(file)
  if (fileInput.value) fileInput.value.value = ''
}

const handleUpload = async (file: File) => {
  uploadError.value = ''

  if (file.size > 5 * 1024 * 1024) {
    uploadError.value = 'Ukuran file melebihi 5MB.'
    return
  }

  // Show local preview immediately (full quality)
  previewUrl.value = URL.createObjectURL(file)

  uploading.value = true
  uploadProgress.value = 10

  const ext = file.name.split('.').pop()
  const fileName = `${props.folder}/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`

  const progressInterval = setInterval(() => {
    if (uploadProgress.value < 85) uploadProgress.value += 12
  }, 200)

  const { data, error } = await supabase.storage
    .from(props.bucket)
    .upload(fileName, file, { upsert: false, contentType: file.type })

  clearInterval(progressInterval)
  uploadProgress.value = 100

  if (error || !data) {
    uploadError.value = 'Gagal mengunggah. Pastikan bucket "images" sudah ada di Supabase Storage.'
    previewUrl.value = props.modelValue || ''
    uploading.value = false
    uploadProgress.value = 0
    return
  }

  const { data: urlData } = supabase.storage.from(props.bucket).getPublicUrl(data.path)
  previewUrl.value = urlData.publicUrl
  emit('update:modelValue', urlData.publicUrl)

  setTimeout(() => {
    uploading.value = false
    uploadProgress.value = 0
  }, 400)
}
</script>
