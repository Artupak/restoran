from django.contrib import admin
from .models import (
    Kategori, Alerjen, Hastalik, Yemek, Malzeme,
    Siparis, SiparisKalem, Sikayet, OneriKaydi
)

admin.site.site_header = "Restoran Yonetim Paneli"
admin.site.site_title = "Restoran Admin"
admin.site.index_title = "Yonetim bolumunu secin"


@admin.register(Kategori)
class KategoriAdmin(admin.ModelAdmin):
    list_display = ["ad", "sira", "yemek_sayisi"]
    list_editable = ["sira"]
    search_fields = ["ad"]

    def yemek_sayisi(self, obj):
        return obj.yemekler.count()
    yemek_sayisi.short_description = "Yemek Sayisi"


@admin.register(Alerjen)
class AlerjenAdmin(admin.ModelAdmin):
    list_display = ["ad", "yemek_sayisi"]
    search_fields = ["ad"]

    def yemek_sayisi(self, obj):
        return obj.yemekler.count()
    yemek_sayisi.short_description = "Ilgili Yemek"


@admin.register(Hastalik)
class HastalikAdmin(admin.ModelAdmin):
    list_display = ["ad", "uygun_yemek_sayisi"]
    search_fields = ["ad"]

    def uygun_yemek_sayisi(self, obj):
        return obj.uygun_yemekler.count()
    uygun_yemek_sayisi.short_description = "Uygun Yemek"


@admin.register(Yemek)
class YemekAdmin(admin.ModelAdmin):
    list_display = [
        "ad", "kategori", "fiyat", "kalori", "tat_profili",
        "sure", "mevsim", "aktif", "alerjen_goster"
    ]
    list_filter = ["kategori", "tat_profili", "mevsim", "aktif", "alerjenler"]
    search_fields = ["ad", "icerik", "aciklama"]
    list_editable = ["fiyat", "aktif"]
    filter_horizontal = ["alerjenler", "uygun_hastaliklar"]
    readonly_fields = ["olusturma_tarihi", "guncelleme_tarihi"]

    fieldsets = (
        ("Temel Bilgiler", {
            "fields": ("ad", "kategori", "aciklama", "gorsel", "aktif")
        }),
        ("Icerik ve Beslenme", {
            "fields": ("icerik", "kalori", "tat_profili")
        }),
        ("Fiyat ve Hazirlik", {
            "fields": ("fiyat", "sure", "mevsim")
        }),
        ("Saglik Bilgileri", {
            "fields": ("alerjenler", "uygun_hastaliklar"),
            "classes": ("collapse",),
        }),
        ("Sistem", {
            "fields": ("olusturma_tarihi", "guncelleme_tarihi"),
            "classes": ("collapse",),
        }),
    )

    def alerjen_goster(self, obj):
        alerjenler = obj.alerjenler.all()
        return ", ".join([a.ad for a in alerjenler]) if alerjenler else "-"
    alerjen_goster.short_description = "Alerjenler"


@admin.register(Malzeme)
class MalzemeAdmin(admin.ModelAdmin):
    list_display = ["ad", "miktar", "birim", "min_stok", "durum_goster"]
    list_filter = ["birim"]
    search_fields = ["ad"]
    list_editable = ["miktar", "min_stok"]

    def durum_goster(self, obj):
        return "KRITIK" if obj.kritik_mi else "Normal"
    durum_goster.short_description = "Stok Durumu"


class SiparisKalemInline(admin.TabularInline):
    model = SiparisKalem
    extra = 1
    readonly_fields = ["ara_toplam_goster"]
    fields = ["yemek", "adet", "birim_fiyat", "notlar", "ara_toplam_goster"]

    def ara_toplam_goster(self, obj):
        return f"{obj.ara_toplam:.2f} TL" if obj.pk else "-"
    ara_toplam_goster.short_description = "Ara Toplam"


@admin.register(Siparis)
class SiparisAdmin(admin.ModelAdmin):
    list_display = [
        "id", "durum", "masa_no", "kalem_sayisi",
        "toplam_tutar", "olusturma_tarihi"
    ]
    list_filter = ["durum", "olusturma_tarihi"]
    search_fields = ["id", "notlar", "session_id"]
    list_editable = ["masa_no"]
    readonly_fields = ["olusturma_tarihi", "guncelleme_tarihi", "toplam_tutar"]
    inlines = [SiparisKalemInline]
    date_hierarchy = "olusturma_tarihi"

    actions = ["alindi_yap", "hazirlaniyor_yap", "hazir_yap", "teslim_yap"]

    def kalem_sayisi(self, obj):
        return obj.kalemler.count()
    kalem_sayisi.short_description = "Kalem"

    @admin.action(description="Secilenleri 'Alindi' yap")
    def alindi_yap(self, request, queryset):
        queryset.update(durum="alindi")

    @admin.action(description="Secilenleri 'Hazirlaniyor' yap")
    def hazirlaniyor_yap(self, request, queryset):
        queryset.update(durum="hazirlaniyor")

    @admin.action(description="Secilenleri 'Hazir' yap")
    def hazir_yap(self, request, queryset):
        queryset.update(durum="hazir")

    @admin.action(description="Secilenleri 'Teslim Edildi' yap")
    def teslim_yap(self, request, queryset):
        queryset.update(durum="teslim_edildi")


@admin.register(Sikayet)
class SikayetAdmin(admin.ModelAdmin):
    list_display = ["id", "sikayet_kisalt", "zaman", "cozuldu"]
    list_filter = ["cozuldu", "zaman"]
    list_editable = ["cozuldu"]
    search_fields = ["sikayet"]

    def sikayet_kisalt(self, obj):
        return obj.sikayet[:80] + "..." if len(obj.sikayet) > 80 else obj.sikayet
    sikayet_kisalt.short_description = "Sikayet"


@admin.register(OneriKaydi)
class OneriKaydiAdmin(admin.ModelAdmin):
    list_display = ["kullanici_id", "secilen_yemek", "tarih"]
    list_filter = ["tarih", "secilen_yemek"]
    search_fields = ["kullanici_id"]
    readonly_fields = ["tarih"]
