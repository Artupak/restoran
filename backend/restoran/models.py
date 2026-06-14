from django.db import models


class Kategori(models.Model):
    ad = models.CharField(max_length=100, unique=True, verbose_name="Kategori Adi")
    icon = models.CharField(max_length=10, blank=True, default="", verbose_name="Ikon")
    sira = models.IntegerField(default=0, verbose_name="Siralama")

    class Meta:
        verbose_name = "Kategori"
        verbose_name_plural = "Kategoriler"
        ordering = ["sira", "ad"]

    def __str__(self):
        return self.ad


class Alerjen(models.Model):
    ad = models.CharField(max_length=100, unique=True, verbose_name="Alerjen Adi")

    class Meta:
        verbose_name = "Alerjen"
        verbose_name_plural = "Alerjenler"
        ordering = ["ad"]

    def __str__(self):
        return self.ad


class Hastalik(models.Model):
    ad = models.CharField(max_length=100, unique=True, verbose_name="Hastalik Adi")

    class Meta:
        verbose_name = "Hastalik"
        verbose_name_plural = "Hastaliklar"
        ordering = ["ad"]

    def __str__(self):
        return self.ad


class Yemek(models.Model):
    TAT_PROFILI_CHOICES = [
        ("tatli", "Tatli"),
        ("tuzlu", "Tuzlu"),
        ("eksi", "Eksi"),
        ("aci", "Aci"),
        ("umami", "Umami"),
    ]

    MEVSIM_CHOICES = [
        ("4 mevsim", "4 Mevsim"),
        ("ilkbahar", "Ilkbahar"),
        ("yaz", "Yaz"),
        ("sonbahar", "Sonbahar"),
        ("kis", "Kis"),
    ]

    ad = models.CharField(max_length=200, verbose_name="Yemek Adi")
    kategori = models.ForeignKey(
        Kategori, on_delete=models.SET_NULL, null=True, blank=True,
        related_name="yemekler", verbose_name="Kategori"
    )
    aciklama = models.TextField(blank=True, verbose_name="Aciklama")
    icerik = models.TextField(
        help_text="Virgul ile ayrilmis malzeme listesi", verbose_name="Icerik"
    )
    fiyat = models.DecimalField(
        max_digits=8, decimal_places=2, default=0, verbose_name="Fiyat (TL)"
    )
    tat_profili = models.CharField(
        max_length=20, choices=TAT_PROFILI_CHOICES, default="tuzlu",
        verbose_name="Tat Profili"
    )
    kalori = models.IntegerField(default=0, verbose_name="Kalori (kcal)")
    sure = models.IntegerField(
        default=15, help_text="Dakika cinsinden", verbose_name="Hazirlik Suresi"
    )
    mevsim = models.CharField(
        max_length=20, choices=MEVSIM_CHOICES, default="4 mevsim",
        verbose_name="Mevsim"
    )
    gorsel = models.ImageField(
        upload_to="yemek_gorselleri/", blank=True, null=True, verbose_name="Gorsel"
    )
    aktif = models.BooleanField(default=True, verbose_name="Menude Aktif")

    alerjenler = models.ManyToManyField(
        Alerjen, blank=True, related_name="yemekler", verbose_name="Alerjenler"
    )
    uygun_hastaliklar = models.ManyToManyField(
        Hastalik, blank=True, related_name="uygun_yemekler",
        verbose_name="Uygun Oldugu Hastaliklar"
    )

    olusturma_tarihi = models.DateTimeField(auto_now_add=True)
    guncelleme_tarihi = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Yemek"
        verbose_name_plural = "Yemekler"
        ordering = ["kategori", "ad"]

    def __str__(self):
        return f"{self.ad} ({self.fiyat} TL)"

    @property
    def icerik_listesi(self):
        return [i.strip() for i in self.icerik.split(",") if i.strip()]

    @property
    def alerjen_listesi(self):
        return list(self.alerjenler.values_list("ad", flat=True))


class Malzeme(models.Model):
    ad = models.CharField(max_length=200, unique=True, verbose_name="Malzeme Adi")
    miktar = models.IntegerField(default=0, verbose_name="Miktar (gram)")
    birim = models.CharField(max_length=20, default="gram", verbose_name="Birim")
    min_stok = models.IntegerField(default=1000, verbose_name="Minimum Stok Seviyesi")

    class Meta:
        verbose_name = "Malzeme"
        verbose_name_plural = "Malzemeler"
        ordering = ["ad"]

    def __str__(self):
        return f"{self.ad} ({self.miktar} {self.birim})"

    @property
    def kritik_mi(self):
        return self.miktar <= self.min_stok


class Siparis(models.Model):
    DURUM_CHOICES = [
        ("alindi", "Alindi"),
        ("hazirlaniyor", "Hazirlaniyor"),
        ("hazir", "Hazir"),
        ("teslim_edildi", "Teslim Edildi"),
        ("iptal", "Iptal"),
    ]

    masa_no = models.IntegerField(null=True, blank=True, verbose_name="Masa No")
    durum = models.CharField(
        max_length=20, choices=DURUM_CHOICES, default="alindi", verbose_name="Durum"
    )
    notlar = models.TextField(blank=True, verbose_name="Notlar")
    session_id = models.CharField(max_length=100, blank=True, verbose_name="Oturum ID")
    toplam_tutar = models.DecimalField(
        max_digits=10, decimal_places=2, default=0, verbose_name="Toplam Tutar (TL)"
    )
    olusturma_tarihi = models.DateTimeField(auto_now_add=True)
    guncelleme_tarihi = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Siparis"
        verbose_name_plural = "Siparisler"
        ordering = ["-olusturma_tarihi"]

    def __str__(self):
        return f"Siparis #{self.id} - {self.get_durum_display()} ({self.toplam_tutar} TL)"

    def toplam_hesapla(self):
        toplam = sum(
            kalem.adet * kalem.birim_fiyat for kalem in self.kalemler.all()
        )
        self.toplam_tutar = toplam
        self.save(update_fields=["toplam_tutar"])
        return toplam


class SiparisKalem(models.Model):
    siparis = models.ForeignKey(
        Siparis, on_delete=models.CASCADE, related_name="kalemler"
    )
    yemek = models.ForeignKey(
        Yemek, on_delete=models.SET_NULL, null=True, related_name="siparis_kalemleri"
    )
    adet = models.IntegerField(default=1)
    birim_fiyat = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    notlar = models.TextField(blank=True)

    class Meta:
        verbose_name = "Siparis Kalemi"
        verbose_name_plural = "Siparis Kalemleri"

    def __str__(self):
        return f"{self.adet}x {self.yemek.ad if self.yemek else '?'}"

    @property
    def ara_toplam(self):
        return self.adet * self.birim_fiyat

    def save(self, *args, **kwargs):
        if self.yemek and not self.birim_fiyat:
            self.birim_fiyat = self.yemek.fiyat
        super().save(*args, **kwargs)


class Sikayet(models.Model):
    sikayet = models.TextField(verbose_name="Sikayet Metni")
    zaman = models.DateTimeField(auto_now_add=True)
    cozuldu = models.BooleanField(default=False, verbose_name="Cozuldu mu?")

    class Meta:
        verbose_name = "Sikayet"
        verbose_name_plural = "Sikayetler"
        ordering = ["-zaman"]

    def __str__(self):
        durum = "cozuldu" if self.cozuldu else "bekliyor"
        return f"Sikayet #{self.id} - {durum}"


class OneriKaydi(models.Model):
    kullanici_id = models.CharField(max_length=100, blank=True)
    secilen_yemek = models.ForeignKey(
        Yemek, on_delete=models.SET_NULL, null=True, blank=True
    )
    kriterler = models.JSONField(default=dict)
    tarih = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Oneri Kaydi"
        verbose_name_plural = "Oneri Kayitlari"
        ordering = ["-tarih"]

    def __str__(self):
        return f"{self.kullanici_id} -> {self.secilen_yemek}"
