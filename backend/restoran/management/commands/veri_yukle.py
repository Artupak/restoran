import json
from pathlib import Path
from django.core.management.base import BaseCommand
from django.conf import settings
from restoran.models import (
    Kategori, Alerjen, Hastalik, Yemek, Malzeme, Sikayet
)


class Command(BaseCommand):
    help = "Baslangic verilerini yukler"

    def handle(self, *args, **options):
        self.stdout.write("Baslangic verileri yukleniyor...\n")

        kategoriler = {
            "Ana Yemek": "",
            "Başlangıç": "",
            "Tatlı": "",
            "İçecek": "",
            "Ara Sıcak": "",
        }
        for i, (ad, icon) in enumerate(kategoriler.items()):
            Kategori.objects.get_or_create(ad=ad, defaults={"icon": icon, "sira": i})
        self.stdout.write(f"  {len(kategoriler)} kategori olusturuldu")

        alerjenler = ["gluten", "laktoz", "yumurta", "findik", "fistik"]
        for a in alerjenler:
            Alerjen.objects.get_or_create(ad=a)
        self.stdout.write(f"  {len(alerjenler)} alerjen olusturuldu")

        hastaliklar = ["seker", "tansiyon", "colyak", "kolestrol"]
        for h in hastaliklar:
            Hastalik.objects.get_or_create(ad=h)
        self.stdout.write(f"  {len(hastaliklar)} hastalik olusturuldu")

        menu_path = Path(settings.DATA_DIR) / "menu.json"
        if menu_path.exists():
            with open(menu_path, "r", encoding="utf-8") as f:
                menu_data = json.load(f)

            for item in menu_data:
                kategori_obj, _ = Kategori.objects.get_or_create(ad=item["kategori"])
                yemek, created = Yemek.objects.get_or_create(
                    ad=item["ad"],
                    defaults={
                        "kategori": kategori_obj,
                        "icerik": ", ".join(item.get("icerik", [])),
                        "fiyat": item.get("fiyat", 0),
                        "tat_profili": item.get("tat_profili", "tuzlu"),
                        "kalori": item.get("kalori", 0),
                        "sure": item.get("sure", 15),
                        "mevsim": item.get("mevsim", "4 mevsim"),
                    }
                )
                if created:
                    for alerjen_adi in item.get("alerjenler", []):
                        alerjen_obj, _ = Alerjen.objects.get_or_create(ad=alerjen_adi)
                        yemek.alerjenler.add(alerjen_obj)

            self.stdout.write(f"  {len(menu_data)} yemek menuye eklendi")
        else:
            self.stdout.write(self.style.WARNING(f"  {menu_path} bulunamadi"))

        inv_path = Path(settings.DATA_DIR) / "inventory.json"
        if inv_path.exists():
            with open(inv_path, "r", encoding="utf-8") as f:
                inv_data = json.load(f)

            for malzeme_adi, miktar in inv_data.items():
                Malzeme.objects.get_or_create(
                    ad=malzeme_adi,
                    defaults={"miktar": miktar, "birim": "gram"}
                )

            self.stdout.write(f"  {len(inv_data)} malzeme stoga eklendi")
        else:
            self.stdout.write(self.style.WARNING(f"  {inv_path} bulunamadi"))

        comp_path = Path(settings.DATA_DIR) / "complaints_log.txt"
        if comp_path.exists():
            with open(comp_path, "r", encoding="utf-8") as f:
                count = 0
                for line in f:
                    if "]" in line:
                        _, sikayet = line.split("]", 1)
                        Sikayet.objects.get_or_create(sikayet=sikayet.strip())
                        count += 1
            self.stdout.write(f"  {count} sikayet kaydedildi")

        self.stdout.write(self.style.SUCCESS("\nTum veriler basariyla yuklendi."))
