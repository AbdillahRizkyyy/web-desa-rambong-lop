<template>
  <CrudAdmin
    tableName="statistik"
    title="Statistik Desa"
    subtitle="Data statistik utama yang tampil di halaman depan"
    orderBy="id"
    :columns="[
      { key: 'label', label: 'Label' },
      { key: 'value', label: 'Nilai' },
      { key: 'unit', label: 'Satuan' },
      { key: 'icon', label: 'Icon' },
    ]"
    :fields="[
      { key: 'label', label: 'Label (contoh: Jumlah Penduduk)', required: true },
      { key: 'value', label: 'Nilai (angka)', type: 'number', required: true },
      { key: 'unit', label: 'Satuan (contoh: Jiwa, KK, Ha)' },
      { key: 'icon', label: 'Nama Icon (contoh: Users, Home, Map)' },
    ]"
  />
</template>
<script setup lang="ts">
import CrudAdmin from './CrudAdmin.vue'
</script>
