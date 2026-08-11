<template>
  <CrudAdmin
    tableName="pejabat_desa"
    title="Perangkat Desa"
    subtitle="Daftar pejabat dan perangkat gampong"
    orderBy="id"
    :columns="[
      { key: 'nama', label: 'Nama' },
      { key: 'jabatan', label: 'Jabatan' },
      { key: 'periode', label: 'Periode' },
    ]"
    :fields="[
      { key: 'nama', label: 'Nama Lengkap', required: true },
      { key: 'jabatan', label: 'Jabatan (contoh: Kepala Desa (Keuchik))', required: true },
      { key: 'periode', label: 'Periode (contoh: 2026–2031)' },
    ]"
  />
</template>
<script setup lang="ts">
import CrudAdmin from './CrudAdmin.vue'
</script>
