from rest_framework import serializers
from .models import (
    Kategori, Alerjen, Hastalik, Yemek, Malzeme,
    Siparis, SiparisKalem, Sikayet, OneriKaydi
)


class KategoriSerializer(serializers.ModelSerializer):
    yemek_sayisi = serializers.IntegerField(source="yemekler.count", read_only=True)

    class Meta:
        model = Kategori
        fields = ["id", "ad", "icon", "sira", "yemek_sayisi"]


class AlerjenSerializer(serializers.ModelSerializer):
    class Meta:
        model = Alerjen
        fields = ["id", "ad"]


class HastalikSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hastalik
        fields = ["id", "ad"]


class YemekListSerializer(serializers.ModelSerializer):
    kategori_ad = serializers.CharField(source="kategori.ad", read_only=True, default="")
    alerjenler = AlerjenSerializer(many=True, read_only=True)

    class Meta:
        model = Yemek
        fields = [
            "id", "ad", "kategori", "kategori_ad", "fiyat", "kalori",
            "tat_profili", "sure", "mevsim", "aktif", "alerjenler", "gorsel"
        ]


class YemekDetailSerializer(serializers.ModelSerializer):
    kategori_ad = serializers.CharField(source="kategori.ad", read_only=True, default="")
    alerjenler = AlerjenSerializer(many=True, read_only=True)
    uygun_hastaliklar = HastalikSerializer(many=True, read_only=True)
    icerik_listesi = serializers.ListField(read_only=True)

    class Meta:
        model = Yemek
        fields = [
            "id", "ad", "kategori", "kategori_ad", "aciklama", "icerik",
            "icerik_listesi", "fiyat", "tat_profili", "kalori", "sure",
            "mevsim", "gorsel", "aktif", "alerjenler", "uygun_hastaliklar",
            "olusturma_tarihi", "guncelleme_tarihi"
        ]


class MalzemeSerializer(serializers.ModelSerializer):
    kritik_mi = serializers.BooleanField(read_only=True)

    class Meta:
        model = Malzeme
        fields = ["id", "ad", "miktar", "birim", "min_stok", "kritik_mi"]


class SiparisKalemSerializer(serializers.ModelSerializer):
    yemek_ad = serializers.CharField(source="yemek.ad", read_only=True, default="")
    ara_toplam = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = SiparisKalem
        fields = ["id", "yemek", "yemek_ad", "adet", "birim_fiyat", "notlar", "ara_toplam"]


class SiparisListSerializer(serializers.ModelSerializer):
    durum_display = serializers.CharField(source="get_durum_display", read_only=True)
    kalem_sayisi = serializers.IntegerField(source="kalemler.count", read_only=True)

    class Meta:
        model = Siparis
        fields = [
            "id", "durum", "durum_display", "masa_no", "kalem_sayisi",
            "toplam_tutar", "olusturma_tarihi"
        ]


class SiparisDetailSerializer(serializers.ModelSerializer):
    durum_display = serializers.CharField(source="get_durum_display", read_only=True)
    kalemler = SiparisKalemSerializer(many=True, read_only=True)

    class Meta:
        model = Siparis
        fields = [
            "id", "durum", "durum_display", "masa_no", "notlar",
            "session_id", "toplam_tutar", "olusturma_tarihi",
            "guncelleme_tarihi", "kalemler"
        ]


class SiparisOlusturSerializer(serializers.Serializer):
    masa_no = serializers.IntegerField(required=False, allow_null=True)
    notlar = serializers.CharField(required=False, default="")
    kalemler = serializers.ListField(child=serializers.DictField())


class SikayetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sikayet
        fields = ["id", "sikayet", "zaman", "cozuldu"]
        read_only_fields = ["zaman"]


class OneriKaydiSerializer(serializers.ModelSerializer):
    yemek_ad = serializers.CharField(source="secilen_yemek.ad", read_only=True, default="")

    class Meta:
        model = OneriKaydi
        fields = ["id", "kullanici_id", "secilen_yemek", "yemek_ad", "kriterler", "tarih"]
        read_only_fields = ["tarih"]


class DashboardSerializer(serializers.Serializer):
    bugun_siparis = serializers.IntegerField()
    ortalama_hazirlama_suresi = serializers.FloatField()
    dusuk_stok_uyari = serializers.IntegerField()
    bugun_gelir = serializers.DecimalField(max_digits=12, decimal_places=2)
    toplam_yemek = serializers.IntegerField()
    aktif_siparis = serializers.IntegerField()


class MenuOneriRequestSerializer(serializers.Serializer):
    ogun = serializers.ChoiceField(choices=["kahvalti", "ogle", "aksam"], default="ogle")
    ruh_hali = serializers.ChoiceField(choices=["hafif", "tok tutan"], default="hafif")
    diyet = serializers.ChoiceField(
        choices=["normal", "vegan", "glutensiz", "laktozsuz"], default="normal"
    )
    kategori = serializers.CharField(default="hepsi")
    tat = serializers.CharField(default="fark etmez")
    kalori = serializers.CharField(default="fark etmez")
    sure = serializers.CharField(default="fark etmez")
    mevsim = serializers.CharField(default="fark etmez")
    hastalik = serializers.CharField(default="yok")
