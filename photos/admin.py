from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Photo, CustomUser

@admin.register(Photo)
class PhotoAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'image', 'uploaded_at')
    search_fields = ('title',)
    readonly_fields = ('uploaded_at',)
    list_filter = ('uploaded_at',)

@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    pass
