from rest_framework import viewsets, filters
from .models import Photo, Album
from .serializers import PhotoSerializer, AlbumSerializer

class AlbumViewSet(viewsets.ModelViewSet):
    queryset = Album.objects.all()
    serializer_class = AlbumSerializer

class PhotoViewSet(viewsets.ModelViewSet):
    queryset = Photo.objects.all()
    serializer_class = PhotoSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["title", "description", "tags"]
