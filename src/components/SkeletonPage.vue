<template>
  <div class="animate-pulse">
    <!-- Navbar skeleton -->
    <div class="h-16 bg-white border-b border-gray-100 flex items-center px-8">
      <div class="h-5 w-32 bg-gray-200 rounded-md" />
      <div class="ml-auto flex gap-6">
        <div class="h-4 w-16 bg-gray-100 rounded" />
        <div class="h-4 w-16 bg-gray-100 rounded" />
        <div class="h-4 w-16 bg-gray-100 rounded" />
        <div class="h-4 w-16 bg-gray-100 rounded" />
      </div>
    </div>

    <!-- Hero skeleton -->
    <div class="min-h-screen flex flex-col justify-center bg-white px-8 py-24 max-w-5xl mx-auto">
      <div class="h-4 w-48 bg-gray-100 rounded mb-8" />
      <div class="h-16 w-3/4 bg-gray-200 rounded-lg mb-4" />
      <div class="h-16 w-1/2 bg-gray-200 rounded-lg mb-8" />
      <div class="h-5 w-2/3 bg-gray-100 rounded mb-2" />
      <div class="h-5 w-1/2 bg-gray-100 rounded mb-10" />
      <div class="flex gap-3">
        <div class="h-10 w-36 bg-gray-200 rounded-lg" />
        <div class="h-10 w-32 bg-gray-100 rounded-lg" />
      </div>
    </div>

    <!-- Stats bar skeleton -->
    <div class="py-16 border-b border-gray-100 bg-gray-50">
      <div class="max-w-5xl mx-auto px-8 grid grid-cols-4 gap-px bg-gray-200 rounded-xl overflow-hidden">
        <div v-for="i in 4" :key="i" class="bg-white px-8 py-8 flex flex-col gap-3">
          <div class="h-8 w-8 bg-gray-100 rounded-lg" />
          <div class="h-8 w-24 bg-gray-200 rounded" />
          <div class="h-4 w-32 bg-gray-100 rounded" />
        </div>
      </div>
    </div>

    <!-- Profil skeleton -->
    <div class="py-24 max-w-5xl mx-auto px-8">
      <div class="h-3 w-20 bg-gray-100 rounded mb-3" />
      <div class="h-8 w-48 bg-gray-200 rounded mb-4" />
      <div class="w-12 h-0.5 bg-gray-200 mb-14" />
      <div class="grid grid-cols-2 gap-12">
        <div class="space-y-3">
          <div class="h-4 w-full bg-gray-100 rounded" />
          <div class="h-4 w-5/6 bg-gray-100 rounded" />
          <div class="h-4 w-4/5 bg-gray-100 rounded" />
          <div class="h-4 w-full bg-gray-100 rounded" />
          <div class="h-4 w-3/4 bg-gray-100 rounded" />
        </div>
        <div class="space-y-4">
          <div v-for="i in 4" :key="i" class="flex items-center gap-4 py-4 border-b border-gray-100">
            <div class="h-4 w-16 bg-gray-100 rounded" />
            <div class="flex-1 h-px bg-gray-100" />
            <div class="h-4 w-32 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    </div>

    <!-- Visi Misi skeleton -->
    <div class="py-24 bg-gray-800">
      <div class="max-w-5xl mx-auto px-8">
        <div class="h-3 w-32 bg-gray-700 rounded mb-3" />
        <div class="h-8 w-64 bg-gray-700 rounded mb-12" />
        <div class="grid grid-cols-5 gap-8">
          <div class="col-span-3 space-y-3">
            <div class="h-4 w-full bg-gray-700 rounded" />
            <div class="h-4 w-5/6 bg-gray-700 rounded" />
            <div class="h-4 w-4/5 bg-gray-700 rounded" />
          </div>
          <div class="col-span-2 space-y-4">
            <div v-for="i in 3" :key="i" class="h-4 w-full bg-gray-700 rounded" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Skeleton loading screen that mimics the main page layout
</script>
