from rest_framework import serializers
from .models import Photo, Album

class AlbumSerializer(serializers.ModelSerializer):
    class Meta:
        model = Album
        fields = "__all__"

class PhotoSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(use_url=True)  

    class Meta:
        model = Photo
        fields = '__all__'
