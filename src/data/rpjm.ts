
// Static constants - won't change between deployments
export const namaGampong = 'Gampong Rambong Lop'
export const kecamatan = 'Kecamatan Madat'
export const kabupaten = 'Kabupaten Aceh Timur'
export const periodePemerintahan = '2026 – 2031'

// All dynamic data now lives in globalState (fetched from Supabase)
// Components should import directly from '../stores/dataStore' for dynamic data,
// OR use the helper functions below.

export { globalState, isLoading, fetchAllData } from '../stores/dataStore'
