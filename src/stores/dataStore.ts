import { reactive, ref } from 'vue'
import { supabase } from '../lib/supabase'

export const globalState = reactive({
  profil: null as any,
  statistik: [] as any[],
  pejabat: [] as any[],
  lembaga: [] as any[],
  potensi: [] as any[],
  program: [] as any[],
  sdgs: [] as any[],
  apbdes: [] as any[],
  berita: [] as any[],
  galeri: [] as any[]
})

export const isLoading = ref(true)

export const fetchAllData = async () => {
  isLoading.value = true
  try {
    const [
      profilRes,
      statistikRes,
      pejabatRes,
      lembagaRes,
      potensiRes,
      programRes,
      sdgsRes,
      apbdesRes,
      beritaRes,
      galeriRes
    ] = await Promise.all([
      supabase.from('profil_desa').select('*').limit(1).single(),
      supabase.from('statistik').select('*').order('id'),
      supabase.from('pejabat_desa').select('*').order('id'),
      supabase.from('lembaga_desa').select('*').order('id'),
      supabase.from('potensi_desa').select('*').order('id'),
      supabase.from('program_rpjm').select('*, items:program_rpjm_items(*)'),
      supabase.from('sdgs_desa').select('*').order('no'),
      supabase.from('apbdes').select('*').order('id'),
      supabase.from('berita').select('*').order('created_at', { ascending: false }),
      supabase.from('galeri_desa').select('*').order('created_at', { ascending: false })
    ])

    if (profilRes.data) globalState.profil = profilRes.data
    if (statistikRes.data) globalState.statistik = statistikRes.data
    if (pejabatRes.data) globalState.pejabat = pejabatRes.data
    if (lembagaRes.data) globalState.lembaga = lembagaRes.data
    if (potensiRes.data) globalState.potensi = potensiRes.data
    if (programRes.data) globalState.program = programRes.data
    if (sdgsRes.data) globalState.sdgs = sdgsRes.data
    if (apbdesRes.data) globalState.apbdes = apbdesRes.data
    if (beritaRes.data) globalState.berita = beritaRes.data
    if (galeriRes.data) globalState.galeri = galeriRes.data

  } catch (error) {
    console.error('Error fetching data from Supabase:', error)
  } finally {
    isLoading.value = false
  }
}
