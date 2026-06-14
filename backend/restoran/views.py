import random
from datetime import date
from decimal import Decimal

from django.db.models import Sum, Avg, Count, Q
from django.utils import timezone
from rest_framework import viewsets, status
from rest_framework.decorators import api_view, action
from rest_framework.response import Response

from .models import (
    Kategori, Alerjen, Hastalik, Yemek, Malzeme,
    Siparis, SiparisKalem, Sikayet, OneriKaydi
)
from .serializers import (
    KategoriSerializer, AlerjenSerializer, HastalikSerializer,
    YemekListSerializer, YemekDetailSerializer,
    MalzemeSerializer,
    SiparisListSerializer, SiparisDetailSerializer, SiparisOlusturSerializer,
    SiparisKalemSerializer,
    SikayetSerializer, OneriKaydiSerializer,
    DashboardSerializer, MenuOneriRequestSerializer
)


class KategoriViewSet(viewsets.ModelViewSet):
    queryset = Kategori.objects.all()
    serializer_class = KategoriSerializer
    search_fields = ["ad"]


class AlerjenViewSet(viewsets.ModelViewSet):
    queryset = Alerjen.objects.all()
    serializer_class = AlerjenSerializer


class HastalikViewSet(viewsets.ModelViewSet):
    queryset = Hastalik.objects.all()
    serializer_class = HastalikSerializer


class YemekViewSet(viewsets.ModelViewSet):
    queryset = Yemek.objects.select_related("kategori").prefetch_related("alerjenler")

    def get_serializer_class(self):
        if self.action == "retrieve":
            return YemekDetailSerializer
        return YemekListSerializer

    def get_queryset(self):
        qs = super().get_queryset()

        kategori = self.request.query_params.get("kategori")
        if kategori:
            qs = qs.filter(kategori__ad__icontains=kategori)

        aktif = self.request.query_params.get("aktif")
        if aktif is not None:
            qs = qs.filter(aktif=aktif.lower() in ("true", "1"))

        arama = self.request.query_params.get("arama")
        if arama:
            qs = qs.filter(Q(ad__icontains=arama) | Q(icerik__icontains=arama))

        tat = self.request.query_params.get("tat")
        if tat:
            qs = qs.filter(tat_profili=tat)

        mevsim = self.request.query_params.get("mevsim")
        if mevsim:
            qs = qs.filter(Q(mevsim=mevsim) | Q(mevsim="4 mevsim"))

        max_kalori = self.request.query_params.get("max_kalori")
        if max_kalori:
            qs = qs.filter(kalori__lte=int(max_kalori))

        return qs


class MalzemeViewSet(viewsets.ModelViewSet):
    queryset = Malzeme.objects.all()
    serializer_class = MalzemeSerializer

    @action(detail=False, methods=["get"])
    def kritik(self, request):
        kritik_liste = [m for m in Malzeme.objects.all() if m.kritik_mi]
        serializer = self.get_serializer(kritik_liste, many=True)
        return Response(serializer.data)


class SiparisViewSet(viewsets.ModelViewSet):
    queryset = Siparis.objects.prefetch_related("kalemler__yemek")

    def get_serializer_class(self):
        if self.action in ("retrieve", "create"):
            return SiparisDetailSerializer
        return SiparisListSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        durum = self.request.query_params.get("durum")
        if durum:
            qs = qs.filter(durum=durum)
        return qs

    def create(self, request, *args, **kwargs):
        ser = SiparisOlusturSerializer(data=request.data)
        ser.is_valid(raise_exception=True)

        siparis = Siparis.objects.create(
            masa_no=ser.validated_data.get("masa_no"),
            notlar=ser.validated_data.get("notlar", ""),
        )

        for kalem_data in ser.validated_data["kalemler"]:
            yemek = Yemek.objects.get(id=kalem_data["yemek_id"])
            SiparisKalem.objects.create(
                siparis=siparis,
                yemek=yemek,
                adet=kalem_data.get("adet", 1),
                birim_fiyat=yemek.fiyat,
                notlar=kalem_data.get("notlar", ""),
            )

        siparis.toplam_hesapla()

        # stoktan dus
        for kalem in siparis.kalemler.all():
            if kalem.yemek:
                for malzeme_adi in kalem.yemek.icerik_listesi:
                    try:
                        malzeme = Malzeme.objects.get(ad__iexact=malzeme_adi.strip())
                        malzeme.miktar = max(0, malzeme.miktar - (100 * kalem.adet))
                        malzeme.save()
                    except Malzeme.DoesNotExist:
                        pass

        result = SiparisDetailSerializer(siparis)
        return Response(result.data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["patch"])
    def durum_guncelle(self, request, pk=None):
        siparis = self.get_object()
        yeni_durum = request.data.get("durum")
        if yeni_durum not in dict(Siparis.DURUM_CHOICES):
            return Response(
                {"error": f"Gecersiz durum: {yeni_durum}"},
                status=status.HTTP_400_BAD_REQUEST
            )
        siparis.durum = yeni_durum
        siparis.save(update_fields=["durum", "guncelleme_tarihi"])
        return Response(SiparisDetailSerializer(siparis).data)


class SikayetViewSet(viewsets.ModelViewSet):
    queryset = Sikayet.objects.all()
    serializer_class = SikayetSerializer


class OneriKaydiViewSet(viewsets.ModelViewSet):
    queryset = OneriKaydi.objects.select_related("secilen_yemek")
    serializer_class = OneriKaydiSerializer


@api_view(["GET"])
def dashboard(request):
    bugun = timezone.now().date()

    bugun_siparisler = Siparis.objects.filter(olusturma_tarihi__date=bugun)
    bugun_gelir = bugun_siparisler.aggregate(
        toplam=Sum("toplam_tutar")
    )["toplam"] or Decimal("0.00")

    ort_sure = Yemek.objects.aggregate(ort=Avg("sure"))["ort"] or 0
    dusuk_stok = sum(1 for m in Malzeme.objects.all() if m.kritik_mi)
    aktif_siparis = Siparis.objects.filter(durum__in=["alindi", "hazirlaniyor"]).count()

    data = {
        "bugun_siparis": bugun_siparisler.count(),
        "ortalama_hazirlama_suresi": round(ort_sure, 1),
        "dusuk_stok_uyari": dusuk_stok,
        "bugun_gelir": bugun_gelir,
        "toplam_yemek": Yemek.objects.filter(aktif=True).count(),
        "aktif_siparis": aktif_siparis,
    }

    return Response(DashboardSerializer(data).data)


@api_view(["GET"])
def satis_raporu(request):
    en_cok_satanlar = (
        SiparisKalem.objects
        .values("yemek__ad")
        .annotate(
            toplam_adet=Sum("adet"),
            toplam_gelir=Sum("birim_fiyat") * Sum("adet")
        )
        .order_by("-toplam_adet")[:10]
    )

    toplam_siparis = Siparis.objects.count()
    toplam_gelir = Siparis.objects.aggregate(t=Sum("toplam_tutar"))["t"] or 0

    return Response({
        "toplam_siparis": toplam_siparis,
        "toplam_gelir": float(toplam_gelir),
        "en_cok_satanlar": list(en_cok_satanlar),
    })


@api_view(["POST"])
def menu_oneri(request):
    ser = MenuOneriRequestSerializer(data=request.data)
    ser.is_valid(raise_exception=True)
    d = ser.validated_data

    qs = Yemek.objects.filter(aktif=True).select_related("kategori").prefetch_related("alerjenler")

    if d["kategori"] != "hepsi":
        qs = qs.filter(kategori__ad__icontains=d["kategori"])

    if d["diyet"] == "glutensiz":
        qs = qs.exclude(alerjenler__ad="gluten")
    elif d["diyet"] == "laktozsuz":
        qs = qs.exclude(alerjenler__ad="laktoz")
    elif d["diyet"] == "vegan":
        qs = qs.exclude(icerik__icontains="yogurt").exclude(
            icerik__icontains="tereyagi"
        ).exclude(icerik__icontains="mozarella")

    if d["kalori"] == "dusuk":
        qs = qs.filter(kalori__lte=400)
    elif d["kalori"] == "orta":
        qs = qs.filter(kalori__gte=400, kalori__lte=700)
    elif d["kalori"] == "yuksek":
        qs = qs.filter(kalori__gte=700)

    if d["tat"] != "fark etmez":
        qs = qs.filter(tat_profili=d["tat"])

    if d["sure"] == "kisa":
        qs = qs.filter(sure__lte=20)
    elif d["sure"] == "uzun":
        qs = qs.filter(sure__gt=20)

    if d["mevsim"] != "fark etmez":
        qs = qs.filter(Q(mevsim=d["mevsim"]) | Q(mevsim="4 mevsim"))

    if d["hastalik"] != "yok":
        qs = qs.filter(uygun_hastaliklar__ad__icontains=d["hastalik"])

    oneriler = qs[:3]
    serializer = YemekDetailSerializer(oneriler, many=True)

    sonuc = []
    for yemek_data in serializer.data:
        nedenler = [
            f"{yemek_data['ad']}, {yemek_data['mevsim']} mevsimine uygun.",
            f"Tat profili {yemek_data['tat_profili']} tercihlerinize uygun.",
            f"Kalorisi {yemek_data['kalori']} kcal, ruh halinize uygun.",
        ]
        yemek_data["oneri_nedeni"] = random.choice(nedenler)
        sonuc.append(yemek_data)

    return Response({
        "oneriler": sonuc,
        "toplam_bulunan": qs.count(),
        "uygulanan_kriterler": d,
    })
