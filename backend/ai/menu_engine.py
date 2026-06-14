import random
from django.db.models import Q
from restoran.models import Yemek


def yemek_oner(ogun="ogle", ruh_hali="hafif", diyet="normal",
               kategori="hepsi", tat="fark etmez", kalori="fark etmez",
               sure="fark etmez", mevsim="fark etmez", hastalik="yok"):

    qs = Yemek.objects.filter(aktif=True).select_related("kategori").prefetch_related("alerjenler")

    if kategori != "hepsi":
        qs = qs.filter(kategori__ad__icontains=kategori)

    if ogun == "kahvalti":
        qs = qs.filter(kategori__ad__in=["Baslangic", "Icecek"])
    elif ogun == "aksam":
        qs = qs.exclude(kategori__ad="Tatli")

    if ruh_hali == "hafif":
        qs = qs.filter(kalori__lte=400)
    elif ruh_hali == "tok tutan":
        qs = qs.filter(kalori__gte=300)

    if diyet == "glutensiz":
        qs = qs.exclude(alerjenler__ad="gluten")
    elif diyet == "laktozsuz":
        qs = qs.exclude(alerjenler__ad="laktoz")
    elif diyet == "vegan":
        qs = qs.exclude(
            Q(icerik__icontains="yogurt") |
            Q(icerik__icontains="tereyagi") |
            Q(icerik__icontains="mozarella")
        )

    if tat != "fark etmez":
        qs = qs.filter(tat_profili=tat)

    if kalori == "dusuk":
        qs = qs.filter(kalori__lte=400)
    elif kalori == "orta":
        qs = qs.filter(kalori__gte=400, kalori__lte=700)
    elif kalori == "yuksek":
        qs = qs.filter(kalori__gte=700)

    if sure == "kisa":
        qs = qs.filter(sure__lte=20)
    elif sure == "uzun":
        qs = qs.filter(sure__gt=20)

    if mevsim != "fark etmez":
        qs = qs.filter(Q(mevsim=mevsim) | Q(mevsim="4 mevsim"))

    if hastalik != "yok":
        qs = qs.filter(uygun_hastaliklar__ad__icontains=hastalik)

    return qs.distinct()[:3]


def neden_bu_yemek(yemek):
    nedenler = [
        f"{yemek.ad}, {yemek.mevsim} mevsimine uygun.",
        f"Tat profili {yemek.tat_profili} tercihlerinize uygun.",
        f"Kalorisi {yemek.kalori} kcal, ruh halinize uygun.",
        f"Bu yemek {yemek.icerik} icerir, doyurucu bir tercih.",
    ]
    return random.choice(nedenler)
