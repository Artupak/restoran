# Restoran Otomasyon Sistemi

AI destekli restoran siparis otomasyon projesi.

## Proje Yapisi

```
restoran/
├── backend/                  # Django + DRF Backend
│   ├── manage.py
│   ├── config/               # Proje ayarlari
│   ├── restoran/             # Ana uygulama (models, views, serializers, admin)
│   ├── ai/                   # AI oneri motoru
│   ├── data/                 # Baslangic verileri
│   └── requirements.txt
├── frontend/                 # React TypeScript Frontend
│   └── src/
├── backend_yedek/            # Eski Flask backend yedegi
└── README.md
```

## Kurulum

### Backend

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py veri_yukle
python manage.py runserver 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Erisim

| URL | Aciklama |
|-----|----------|
| `localhost:8000/admin/` | Django Admin Panel |
| `localhost:8000/api/` | REST API |
| `localhost:8000/api/yemekler/` | Menu API |
| `localhost:8000/api/siparisler/` | Siparis API |
| `localhost:8000/api/malzemeler/` | Stok API |
| `localhost:8000/api/dashboard/` | Dashboard verileri |
| `localhost:8000/api/menu-oneri/` | AI oneri endpoint |
| `localhost:8000/api/satis-raporu/` | Satis raporu |
| `localhost:5173/` | React Frontend |

## API Ornekleri

Siparis olusturma:
```json
POST /api/siparisler/
{
  "masa_no": 5,
  "kalemler": [
    {"yemek_id": 1, "adet": 2},
    {"yemek_id": 5, "adet": 1}
  ]
}
```

AI oneri:
```json
POST /api/menu-oneri/
{
  "ogun": "aksam",
  "ruh_hali": "tok tutan",
  "diyet": "normal",
  "kategori": "hepsi",
  "tat": "tuzlu",
  "kalori": "fark etmez",
  "mevsim": "kis"
}
```

## Teknolojiler

| Katman | Teknoloji |
|--------|-----------|
| Backend | Django, Django REST Framework, SQLite |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| AI | Django ORM tabanli filtreleme |
