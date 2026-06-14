from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r"kategoriler", views.KategoriViewSet)
router.register(r"yemekler", views.YemekViewSet)
router.register(r"malzemeler", views.MalzemeViewSet)
router.register(r"siparisler", views.SiparisViewSet)
router.register(r"alerjenler", views.AlerjenViewSet)
router.register(r"hastaliklar", views.HastalikViewSet)
router.register(r"sikayetler", views.SikayetViewSet)
router.register(r"oneriler", views.OneriKaydiViewSet)

urlpatterns = [
    path("", include(router.urls)),
    path("dashboard/", views.dashboard, name="dashboard"),
    path("satis-raporu/", views.satis_raporu, name="satis-raporu"),
    path("menu-oneri/", views.menu_oneri, name="menu-oneri"),
]
