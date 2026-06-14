# AI Destekli Restoran Otomasyonu - Frontend Proje Akışı

## 1. Projenin Amacı

Bu proje, restoranlar için geliştirilen AI destekli sipariş otomasyonu sisteminin **frontend (UI/UX) katmanını** temsil eder. Amaç; müşteri, yönetici ve mutfak personelinin kullandığı ekranları profesyonel, sezgisel ve pazarlanabilir bir kullanıcı arayüzüyle sunmaktır.

### Bu Sürüm:
- ✅ **Backend içermez** — Sadece UI katmanı
- ✅ **Demo / sunum / MVP amaçlıdır** — Gerçek ürün hissi verir
- ✅ **Gerçek backend entegrasyonuna hazır UI mimarisi** sunar
- ✅ **Statik demo veriler** ile çalışır (sayfa içinde tanımlı)

---

## 2. Kapsam

### Dahil Olanlar (Frontend)

#### Müşteri Kiosk Arayüzü
- Hoş geldiniz ekranı ve öneri sistemi
- Menü görüntüleme ve arama
- Sesli sipariş arayüzü (UI simülasyonu)
- Sepet yönetimi
- Sipariş durumu takibi
- Fiş görüntüleme

#### Admin Panel UI
- Dashboard ve KPI kartları
- Sipariş yönetimi
- Stok takibi
- Raporlar ve analizler

#### Mutfak (Kitchen Board) UI
- Kanban tarzı sipariş yönetimi
- Gerçek zamanlı durum güncellemeleri
- Yüksek kontrastlı, hızlı okunabilir ekran

#### Design System ve UI Kit
- Tutarlı renk paleti ve tipografi
- Yeniden kullanılabilir bileşenler
- Erişilebilirlik odaklı tasarım

### Kapsam Dışı

- ❌ Backend API
- ❌ Veritabanı
- ❌ Auth / ödeme sistemleri
- ❌ Gerçek AI model entegrasyonu
- ❌ Mock API katmanı (fetch/axios/react-query yok)

---

## 3. Kullanıcı Rolleri ve Akış

### 3.1 Müşteri (Customer Flow)

```
/kiosk
  ↓
/menu
  ↓
/cart
  ↓
/order
  ↓
/receipt
```

**Alternatif giriş:**
```
/kiosk → /voice → /cart → /order
```

**Sayfa Açıklamaları:**

- **/kiosk**: Hoş geldiniz ekranı, öneriler, ana CTA'lar
- **/menu**: Kategori filtreleme, arama, ürün detay modalı
- **/voice**: Sesli sipariş simülasyonu, komut örnekleri
- **/cart**: Sepet öğeleri, adet kontrolü, not ekleme, özet
- **/order**: Stepper ile sipariş durumu, tahmini süre
- **/receipt**: Fiş görüntüleme, PDF/Sesli okut (UI only)

### 3.2 Admin (Yönetici Flow)

```
/admin/login → /admin/dashboard
  ↓
/admin/orders
  ↓
/admin/inventory
  ↓
/admin/reports
```

**Amaç:**
- Siparişleri izlemek
- Stok durumunu görmek
- Genel performans metriklerini değerlendirmek

### 3.3 Mutfak (Kitchen Flow)

```
/kitchen
```

Siparişler 3 aşamada gösterilir:
- **New** (Yeni)
- **Preparing** (Hazırlanıyor)
- **Ready** (Hazır)

Hızlı aksiyon odaklı, yüksek kontrastlı ekran.

---

## 4. Sayfa Bazlı UI Yapısı

### 4.1 Kiosk (/kiosk)
- Hoş geldiniz alanı
- Ana CTA'lar: "Menüyü Gör", "Sesli Sipariş"
- Öneri kartları (3-6 adet)
- "Neden bu yemek?" drawer/modal
- Loading skeleton + empty state

### 4.2 Menü (/menu)
- Kategori chip'leri (scrollable)
- Arama alanı
- Ürün kart grid
- Ürün detay modalı (qty selector, "Sepete Ekle")
- "Stokta yok" durumu

### 4.3 Sesli Sipariş (/voice)
- Büyük mikrofon butonu (3 state: idle/listening/processing)
- Canlı transcript alanı
- Komut örnekleri
- Text input fallback (demo)
- Sonuç kartları + "Sepete ekle"

### 4.4 Sepet (/cart)
- Ürün listesi
- Adet kontrolü (+/-)
- Not textarea
- Sticky toplam alanı (subtotal, service fee, total)
- Sipariş onay CTA

### 4.5 Sipariş (/order)
- Stepper UI: Received → Preparing → Ready
- Sipariş durumu kartları
- Tahmini hazırlık süresi
- Buttons: "Mutfak Durumunu Gör", "Fişi Gör"
- Demo auto-progress (setTimeout)

### 4.6 Fiş (/receipt)
- Fiş tasarımı (restoran bilgisi, sipariş detayları)
- Toplam, ürünler
- PDF indir (disabled UI / tooltip)
- Sesli okut (UI only)
- KVKK notice

### 4.7 Admin Login (/admin/login)
- Modern login card UI
- Email/password input
- "Giriş Yap" → /admin/dashboard
- Disclaimer: "Demo ekranı — doğrulama backend ile yapılır."

### 4.8 Admin Dashboard (/admin/dashboard)
- KPI kartları: Bugünkü Sipariş, Ortalama Hazırlık Süresi, Düşük Stok Uyarısı, Gelir
- Recent orders table preview
- Alerts panel

### 4.9 Admin Orders (/admin/orders)
- Table with filters (status chips)
- Order detail drawer (right side)

### 4.10 Admin Inventory (/admin/inventory)
- Inventory table
- Min stock highlight (danger badge)
- Inline edit UI (no persistence)

### 4.11 Admin Reports (/admin/reports)
- Tabs: Satışlar / Tercihler / Atık
- Simple chart-like UI (bar rows + stats cards)

### 4.12 Kitchen (/kitchen)
- Kanban board: New / Preparing / Ready
- Her kart: items + time + action buttons
- High-contrast, fast readability

---

## 5. Design System

### Renk Paleti

```css
--primary: #2D6CDF
--primary-600: #2458B6
--accent: #22C55E
--warning: #F59E0B
--danger: #EF4444
--bg: #F7F8FA
--surface: #FFFFFF
--text: #0F172A
--muted: #64748B
--border: #E5E7EB
--dark-bg: #0B1220
--dark-surface: #111B2E
--dark-text: #E5E7EB
--dark-border: #1F2A44
```

### Tipografi

- **Font**: Inter
- **H1**: 32px / 40px line-height
- **H2**: 24px / 32px line-height
- **H3**: 18px / 26px line-height
- **Body**: 16px / 24px line-height
- **Small**: 14px / 20px line-height
- **Micro**: 12px / 16px line-height

### UI Prensipleri

- **8px spacing system**
- **Card radius**: 12-14px
- **Buttons min height**: 44px (kiosk: 52-56px)
- **Soft shadows**, clean borders
- **Accessibility**: visible focus rings, keyboard friendly modals/drawers (ESC close), proper aria labels

---

## 6. Teknik Mimari (Frontend)

### Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **React Router DOM** (routing)
- **Tailwind CSS** (styling)
- **No state management** (Zustand/Redux/React Query yok)
- **Only useState/useMemo/useEffect** when needed

### Dosya Yapısı

```
src/
  app/
    routes.tsx          # Route tanımlamaları
  pages/
    customer/           # Müşteri sayfaları
      KioskPage.tsx
      MenuPage.tsx
      VoicePage.tsx
      CartPage.tsx
      OrderPage.tsx
      ReceiptPage.tsx
    admin/              # Admin sayfaları
      AdminLoginPage.tsx
      AdminDashboardPage.tsx
      AdminOrdersPage.tsx
      AdminInventoryPage.tsx
      AdminReportsPage.tsx
      KitchenPage.tsx
  components/
    layout/             # Layout bileşenleri
      CustomerLayout.tsx
      AdminLayout.tsx
      KitchenLayout.tsx
    ui/                 # UI kit bileşenleri
      Button.tsx
      Card.tsx
      Badge.tsx
      Input.tsx
      Modal.tsx
      Drawer.tsx
      Toast.tsx
      Skeleton.tsx
      Stepper.tsx
      Table.tsx
      EmptyState.tsx
  contracts/
    types.ts            # TypeScript interfaces (backend kontratları)
  styles/
    theme.css           # CSS variables (design tokens)
    globals.css         # Global styles + Tailwind
  lib/
    utils.ts            # Utility functions
  App.tsx               # Main app component
  main.tsx              # Entry point
```

---

## 7. Backend Entegrasyonuna Hazırlık

### TypeScript Contracts

`src/contracts/types.ts` dosyasında backend API response'ları için tip tanımlamaları bulunur. Bu dosya:
- ❌ Mock API içermez
- ✅ Sadece interface/type tanımlamaları içerir
- ✅ Backend ekibinin referans alabileceği kontratlar sağlar

### Demo Data

Her sayfada demo veriler **sayfa içinde** tanımlıdır ve `DEMO_` prefix'i ile işaretlenmiştir. Backend entegrasyonu sırasında:
1. Demo data kaldırılır
2. API çağrıları eklenir (fetch/axios)
3. State management gerekirse eklenir (React Query, Zustand, vb.)

### Entegrasyon Noktaları

Kod içinde `// Backend entegrasyonu ile...` gibi yorumlar bulunur. Bu noktalar:
- API çağrılarının yapılacağı yerler
- State güncellemelerinin backend'den geleceği yerler
- Real-time event'lerin bağlanacağı yerler

---

## 8. Routing Yapısı

### Müşteri Rotası

- `/` → `/kiosk` (redirect)
- `/kiosk` → KioskPage
- `/menu` → MenuPage
- `/voice` → VoicePage
- `/cart` → CartPage
- `/order` → OrderPage
- `/receipt` → ReceiptPage

### Admin Rotası

- `/admin/login` → AdminLoginPage
- `/admin/dashboard` → AdminDashboardPage
- `/admin/orders` → AdminOrdersPage
- `/admin/inventory` → AdminInventoryPage
- `/admin/reports` → AdminReportsPage

### Mutfak Rotası

- `/kitchen` → KitchenPage

### Fallback

- `*` → `/kiosk` (redirect)

---

## 9. UI States (Her Sayfada)

Her sayfa şu durumları destekler:

1. **Loading**: Skeleton component ile gösterilir
2. **Empty**: EmptyState component ile gösterilir
3. **Error**: Error mesajı ve retry butonu
4. **Success**: Normal içerik gösterimi

**Not**: Bu durumlar şu anda local state ile simüle edilir (backend yok).

---

## 10. İçerik ve Pazarlama Kopyası (Turkish)

Profesyonel, güven veren dil kullanılmıştır:

- "Siparişi hızlandır, hatayı azalt."
- "Gerçek zamanlı mutfak ekranı."
- "Stok uyarılarıyla kaybı azalt."
- "Veri temelli kararlar."
- "Size özel öneriler ve hızlı sipariş"

**Lorem ipsum yok** — Tüm metinler Türkçe ve anlamlıdır.

---

## 11. Performans ve Temiz Kod

- ✅ Re-render'ları önlemek için `useMemo` kullanımı
- ✅ Render içinde büyük objeler yok
- ✅ Duplicate CSS yok — tokens + Tailwind
- ✅ Demo data tek yerde (sayfa içinde)
- ✅ Her component dosyası ≤ 150 satır (mümkün olduğunca)

---

## 12. Erişilebilirlik

- ✅ Visible focus rings
- ✅ Keyboard friendly modals/drawers (ESC close)
- ✅ Proper aria labels
- ✅ Semantic HTML
- ✅ Color contrast uyumlu

---

## 13. Sonuç

Bu proje, AI destekli restoran otomasyonu sisteminin **yalnızca frontend katmanını**, ancak **ürün seviyesinde** ele alır. Amaç; teknik olarak sade, görsel olarak güçlü ve sunum açısından ikna edici bir kullanıcı deneyimi sunmaktır.

### Hedeflenen Katma Değer

- ✅ Sunum ve demo için profesyonel ürün hissi
- ✅ Geliştirilebilir ve ölçeklenebilir frontend mimarisi
- ✅ Pazarlamaya uygun, estetik ve güven veren arayüz
- ✅ Backend ekibi için net bir UI kontratı

---

## 14. Geliştirme Notları

### Çalıştırma

```bash
npm install
npm run dev
```

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

---

**Son Güncelleme**: 2024
**Versiyon**: 1.0.0 (Frontend Only)
