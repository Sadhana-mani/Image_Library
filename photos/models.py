from django.db import models
from django.contrib.auth.models import AbstractUser


class CustomUser(AbstractUser):
    # Add extra fields if needed
    bio = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.username
    
    
class Album(models.Model):
    name = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Photo(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)
    tags = models.CharField(max_length=200, blank=True)  # comma-separated tags
    image = models.ImageField(upload_to="photos/")
    album = models.ForeignKey(Album, related_name="photos", on_delete=models.CASCADE, null=True, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
