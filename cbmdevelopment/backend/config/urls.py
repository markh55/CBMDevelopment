from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from website.views import WebsiteList

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/work/', WebsiteList.as_view()),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)