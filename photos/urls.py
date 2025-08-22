from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import PhotoViewSet, AlbumViewSet

router = DefaultRouter()
router.register(r'photos', PhotoViewSet)
router.register(r'albums', AlbumViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
