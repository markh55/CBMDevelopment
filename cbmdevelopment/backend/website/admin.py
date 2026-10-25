from django.contrib import admin
from .models import Website, WorkImage

class WorkImageInline(admin.TabularInline):
    model = WorkImage
    extra = 3

class WebsiteAdmin(admin.ModelAdmin):
    inlines = [WorkImageInline]

admin.site.register(Website, WebsiteAdmin)