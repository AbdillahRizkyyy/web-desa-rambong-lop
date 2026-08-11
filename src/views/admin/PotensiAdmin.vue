<template>
  <CrudAdmin
    tableName="potensi_desa"
    title="Potensi Desa"
    subtitle="Potensi ekonomi dan sumber daya gampong"
    orderBy="id"
    :columns="[
      { key: 'judul', label: 'Judul' },
      { key: 'kategori', label: 'Kategori' },
      { key: 'deskripsi', label: 'Deskripsi' },
    ]"
    :fields="[
      { key: 'judul', label: 'Judul Potensi', required: true },
      { key: 'kategori', label: 'Kategori (Pertanian, Ekonomi, Industri, Perikanan)' },
      { key: 'deskripsi', label: 'Deskripsi' },
    ]"
  />
</template>
<script setup lang="ts">
import CrudAdmin from './CrudAdmin.vue'
</script>
