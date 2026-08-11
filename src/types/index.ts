export interface StatistikItem {
  label: string
  value: number
  unit: string
  icon: string
}

export interface PejabatDesa {
  nama: string
  jabatan: string
  periode?: string
}

export interface ProgramItem {
  judul: string
  deskripsi: string
  status: 'Direncanakan' | 'Berjalan' | 'Selesai'
}

export interface BidangProgram {
  id: string
  nama: string
  icon: string
  warna: string
  programs: ProgramItem[]
}

export interface SDGsItem {
  no: number
  judul: string
  icon: string
  warna: string
  status: 'Tercapai' | 'Dalam Proses' | 'Belum Dimulai' | 'Direncanakan'
  persen: number
}

export interface PotensiItem {
  judul: string
  deskripsi: string
  icon: string
  kategori: 'Pertanian' | 'Ekonomi' | 'Industri' | 'Perikanan'
}

export interface BeritaItem {
  id?: string | number
  judul: string
  tanggal: string
  ringkasan: string
  konten?: string
  kategori: string
  image_url?: string
}

export interface APBDesItem {
  label: string
  nilai: number
  warna: string
}

export interface LembagaDesa {
  nama: string
  singkatan: string
  deskripsi: string
  icon: string
}

export interface GaleriItem {
  id?: string
  judul: string
  image_url: string
  created_at?: string
}
