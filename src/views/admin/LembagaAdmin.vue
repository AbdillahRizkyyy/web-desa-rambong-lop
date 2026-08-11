<template>
  <CrudAdmin
    tableName="lembaga_desa"
    title="Lembaga Kemasyarakatan"
    subtitle="Tuha Puet, LPM, PKK, Karang Taruna, dll"
    orderBy="id"
    :columns="[
      { key: 'nama', label: 'Nama' },
      { key: 'singkatan', label: 'Singkatan' },
      { key: 'deskripsi', label: 'Deskripsi' },
    ]"
    :fields="[
      { key: 'nama', label: 'Nama Lembaga', required: true },
      { key: 'singkatan', label: 'Singkatan (contoh: LPM, PKK)' },
      { key: 'deskripsi', label: 'Deskripsi Singkat' },
    ]"
  />
</template>
<script setup lang="ts">
import CrudAdmin from './CrudAdmin.vue'
</script>
