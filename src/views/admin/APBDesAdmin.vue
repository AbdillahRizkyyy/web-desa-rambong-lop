<template>
  <CrudAdmin
    tableName="apbdes"
    title="APBDes / Anggaran"
    subtitle="Sumber pendapatan desa yang tampil di grafik anggaran"
    orderBy="id"
    :columns="[
      { key: 'label', label: 'Sumber Dana' },
      { key: 'nilai', label: 'Nilai (Rp)' },
      { key: 'warna', label: 'Warna (hex)' },
    ]"
    :fields="[
      { key: 'label', label: 'Label/Nama Sumber Dana', required: true },
      { key: 'nilai', label: 'Nilai dalam Rupiah (angka saja)', type: 'number', required: true },
      { key: 'warna', label: 'Warna hex (contoh: #22c55e)' },
    ]"
  />
</template>
<script setup lang="ts">
import CrudAdmin from './CrudAdmin.vue'
</script>
