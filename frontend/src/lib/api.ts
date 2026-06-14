import axios from 'axios'

const API_BASE = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
})

export interface ApiYemek {
  id: number
  ad: string
  kategori: number
  kategori_ad: string
  aciklama?: string
  icerik?: string
  icerik_listesi?: string[]
  fiyat: string
  kalori: number
  tat_profili: string
  sure: number
  mevsim: string
  aktif: boolean
  alerjenler: { id: number; ad: string }[]
  uygun_hastaliklar?: { id: number; ad: string }[]
  gorsel: string | null
  olusturma_tarihi?: string
  guncelleme_tarihi?: string
}

export interface ApiKategori {
  id: number
  ad: string
  icon: string
  sira: number
  yemek_sayisi: number
}

export interface ApiMalzeme {
  id: number
  ad: string
  miktar: number
  birim: string
  min_stok: number
  kritik_mi: boolean
}

export interface ApiSiparisKalem {
  id: number
  yemek: number
  yemek_ad: string
  adet: number
  birim_fiyat: string
  notlar: string
  ara_toplam: string
}

export interface ApiSiparis {
  id: number
  durum: string
  durum_display: string
  masa_no: number | null
  notlar: string
  session_id: string
  toplam_tutar: string
  olusturma_tarihi: string
  guncelleme_tarihi: string
  kalemler?: ApiSiparisKalem[]
  kalem_sayisi?: number
}

export interface ApiDashboard {
  bugun_siparis: number
  ortalama_hazirlama_suresi: number
  dusuk_stok_uyari: number
  bugun_gelir: string
  toplam_yemek: number
  aktif_siparis: number
}

export interface ApiSatisRaporu {
  toplam_siparis: number
  toplam_gelir: number
  en_cok_satanlar: { yemek__ad: string; toplam_adet: number; toplam_gelir: number }[]
}

export interface ApiOneri extends ApiYemek {
  oneri_nedeni: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

// menu
export const getYemekler = (params?: Record<string, string>) =>
  api.get<PaginatedResponse<ApiYemek>>('/yemekler/', { params })

export const getYemek = (id: number) =>
  api.get<ApiYemek>(`/yemekler/${id}/`)

export const getKategoriler = () =>
  api.get<PaginatedResponse<ApiKategori>>('/kategoriler/')

// siparis
export const getSiparisler = (params?: Record<string, string>) =>
  api.get<PaginatedResponse<ApiSiparis>>('/siparisler/', { params })

export const getSiparis = (id: number) =>
  api.get<ApiSiparis>(`/siparisler/${id}/`)

export const siparisOlustur = (data: {
  masa_no?: number | null
  notlar?: string
  kalemler: { yemek_id: number; adet: number; notlar?: string }[]
}) => api.post<ApiSiparis>('/siparisler/', data)

export const siparisDurumGuncelle = (id: number, durum: string) =>
  api.patch<ApiSiparis>(`/siparisler/${id}/durum_guncelle/`, { durum })

// stok
export const getMalzemeler = () =>
  api.get<PaginatedResponse<ApiMalzeme>>('/malzemeler/')

export const stokGuncelle = (id: number, miktar: number) =>
  api.patch<ApiMalzeme>(`/malzemeler/${id}/`, { miktar })

export const getKritikMalzemeler = () =>
  api.get<ApiMalzeme[]>('/malzemeler/kritik/')

// dashboard & rapor
export const getDashboard = () =>
  api.get<ApiDashboard>('/dashboard/')

export const getSatisRaporu = () =>
  api.get<ApiSatisRaporu>('/satis-raporu/')

// ai oneri
export const getMenuOneri = (kriterler: Record<string, string>) =>
  api.post<{ oneriler: ApiOneri[]; toplam_bulunan: number }>('/menu-oneri/', kriterler)

// sikayet
export const sikayetGonder = (metin: string) =>
  api.post('/sikayetler/', { sikayet: metin })

export default api
