<template>
  <div class="animate-pulse space-y-4">
    <!-- Table skeleton -->
    <div v-if="type === 'table'" class="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <!-- thead -->
      <div class="bg-gray-50 border-b border-gray-100 px-5 py-3 flex gap-6">
        <div v-for="i in cols" :key="i" class="h-3 rounded" :class="i === 1 ? 'w-32 bg-gray-200' : 'w-20 bg-gray-200'" />
      </div>
      <!-- rows -->
      <div class="divide-y divide-gray-50">
        <div v-for="r in rows" :key="r" class="px-5 py-4 flex items-center gap-6">
          <div class="h-4 w-48 bg-gray-100 rounded" />
          <div class="h-4 w-24 bg-gray-100 rounded" />
          <div class="h-4 w-20 bg-gray-100 rounded" />
          <div class="ml-auto flex gap-3">
            <div class="h-3 w-8 bg-gray-100 rounded" />
            <div class="h-3 w-8 bg-gray-100 rounded" />
          </div>
        </div>
      </div>
    </div>

    <!-- Form skeleton (for profil) -->
    <template v-if="type === 'form'">
      <div v-for="section in sections" :key="section" class="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <div class="h-5 w-36 bg-gray-200 rounded mb-5" />
        <div v-for="field in fieldsPerSection" :key="field" class="space-y-1.5">
          <div class="h-3 w-24 bg-gray-100 rounded" />
          <div class="h-9 w-full bg-gray-100 rounded-lg" />
        </div>
      </div>
      <div class="flex justify-end">
        <div class="h-9 w-36 bg-gray-200 rounded-lg" />
      </div>
    </template>

    <!-- SDGs skeleton -->
    <div v-if="type === 'sdgs'" class="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div class="bg-gray-50 border-b border-gray-100 px-5 py-3 flex gap-8">
        <div v-for="i in 4" :key="i" class="h-3 w-20 bg-gray-200 rounded" />
      </div>
      <div class="divide-y divide-gray-50">
        <div v-for="i in 18" :key="i" class="px-5 py-3.5 flex items-center gap-6">
          <div class="h-7 w-7 rounded-md bg-gray-200" />
          <div class="flex-1 h-4 bg-gray-100 rounded" />
          <div class="h-8 w-20 bg-gray-100 rounded-lg" />
          <div class="h-7 w-32 bg-gray-100 rounded-lg" />
        </div>
      </div>
    </div>

    <!-- Dashboard stats skeleton -->
    <template v-if="type === 'dashboard'">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="i in 4" :key="i" class="bg-white rounded-xl border border-gray-100 p-5">
          <div class="h-3 w-28 bg-gray-100 rounded mb-3" />
          <div class="h-8 w-16 bg-gray-200 rounded" />
        </div>
      </div>
      <div>
        <div class="h-4 w-24 bg-gray-200 rounded mb-3" />
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div v-for="i in 6" :key="i" class="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4">
            <div class="w-10 h-10 rounded-lg bg-gray-100" />
            <div class="space-y-1.5">
              <div class="h-4 w-28 bg-gray-200 rounded" />
              <div class="h-3 w-36 bg-gray-100 rounded" />
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'table' | 'form' | 'sdgs' | 'dashboard'
  rows?: number
  cols?: number
  sections?: number
  fieldsPerSection?: number
}>(), {
  type: 'table',
  rows: 6,
  cols: 4,
  sections: 2,
  fieldsPerSection: 3,
})
</script>
