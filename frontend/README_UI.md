# AI Destekli Restoran Otomasyonu - UI Projesi

Bu proje, restoran otomasyonu sisteminin **sadece frontend (UI) katmanını** içerir. Backend entegrasyonu yapılmamıştır.

## 🚀 Hızlı Başlangıç

### Kurulum

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

Tarayıcıda `http://localhost:5173` adresine gidin.

### Build

```bash
npm run build
```

Build çıktısı `dist/` klasöründe oluşturulur.

## 📁 Proje Yapısı

```
src/
  ├── app/              # Routing yapılandırması
  ├── pages/            # Sayfa bileşenleri
  │   ├── customer/     # Müşteri sayfaları
  │   └── admin/        # Admin sayfaları
  ├── components/        # Yeniden kullanılabilir bileşenler
  │   ├── layout/       # Layout bileşenleri
  │   └── ui/           # UI kit bileşenleri
  ├── contracts/        # TypeScript tip tanımlamaları
  ├── styles/           # Global stiller ve tema
  └── lib/              # Utility fonksiyonlar
```

## 🗺️ Route Haritası

### Müşteri Akışı

| Route | Sayfa | Açıklama |
|-------|-------|----------|
| `/` | Kiosk | Ana sayfa (redirect) |
| `/kiosk` | Kiosk | Hoş geldiniz ve öneriler |
| `/menu` | Menü | Ürün listesi ve arama |
| `/voice` | Sesli Sipariş | Sesli sipariş arayüzü |
| `/cart` | Sepet | Sepet yönetimi |
| `/order` | Sipariş | Sipariş durumu takibi |
| `/receipt` | Fiş | Sipariş fişi |

### Admin Akışı

| Route | Sayfa | Açıklama |
|-------|-------|----------|
| `/admin/login` | Admin Giriş | Giriş ekranı |
| `/admin/dashboard` | Dashboard | Genel bakış ve KPI'lar |
| `/admin/orders` | Siparişler | Sipariş yönetimi |
| `/admin/inventory` | Stok | Stok takibi |
| `/admin/reports` | Raporlar | Satış ve analiz raporları |

### Mutfak

| Route | Sayfa | Açıklama |
|-------|-------|----------|
| `/kitchen` | Mutfak Ekranı | Kanban tarzı sipariş yönetimi |

## 🎨 Design System

### Renkler

- **Primary**: `#2D6CDF` (Mavi)
- **Accent**: `#22C55E` (Yeşil)
- **Warning**: `#F59E0B` (Turuncu)
- **Danger**: `#EF4444` (Kırmızı)

### Tipografi

- **Font**: Inter
- **H1**: 32px / 40px
- **H2**: 24px / 32px
- **H3**: 18px / 26px
- **Body**: 16px / 24px

### Spacing

8px tabanlı spacing sistemi kullanılır.

## 🧩 UI Bileşenleri

### Button

```tsx
<Button variant="primary" size="md">Tıkla</Button>
```

Varyantlar: `primary`, `secondary`, `outline`, `ghost`, `danger`
Boyutlar: `sm`, `md`, `lg`

### Card

```tsx
<Card header={<h3>Başlık</h3>} footer={<Button>Eylem</Button>}>
  İçerik
</Card>
```

### Modal

```tsx
<Modal isOpen={open} onClose={() => setOpen(false)} title="Başlık">
  İçerik
</Modal>
```

### Drawer

```tsx
<Drawer isOpen={open} onClose={() => setOpen(false)} title="Başlık" position="bottom">
  İçerik
</Drawer>
```

### Toast

```tsx
const { toasts, showToast, removeToast, ToastContainer } = useToast()

showToast('Başarılı!', 'success')
```

## 📝 Demo Veriler

Tüm sayfalarda demo veriler **sayfa içinde** tanımlıdır ve `DEMO_` prefix'i ile işaretlenmiştir. Backend entegrasyonu sırasında bu veriler kaldırılacak ve API çağrıları eklenecektir.

## 🔌 Backend Entegrasyonu

### TypeScript Contracts

`src/contracts/types.ts` dosyasında backend API response'ları için tip tanımlamaları bulunur. Backend ekibi bu tiplere göre API'ları şekillendirebilir.

### Entegrasyon Noktaları

Kod içinde `// Backend entegrasyonu ile...` gibi yorumlar bulunur. Bu noktalar:
- API çağrılarının yapılacağı yerler
- State güncellemelerinin backend'den geleceği yerler
- Real-time event'lerin bağlanacağı yerler

## ⚠️ Önemli Notlar

1. **Backend yok**: Bu proje sadece UI katmanıdır. API çağrıları, veritabanı, auth gibi backend işlevleri yoktur.

2. **Mock API yok**: Fetch, axios, react-query gibi networking kütüphaneleri kullanılmamıştır.

3. **Local state**: Tüm state yönetimi `useState`, `useMemo`, `useEffect` ile yapılmıştır.

4. **Demo data**: Tüm veriler sayfa içinde tanımlıdır ve gerçek değildir.

5. **No persistence**: Yapılan değişiklikler (sepet, stok güncellemeleri) sayfa yenilendiğinde sıfırlanır.

## 🛠️ Teknolojiler

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **React Router DOM** (routing)
- **Tailwind CSS** (styling)

## 📄 Lisans

Bu proje demo/sunum amaçlıdır.

---

**Versiyon**: 1.0.0 (Frontend Only)
**Son Güncelleme**: 2024

