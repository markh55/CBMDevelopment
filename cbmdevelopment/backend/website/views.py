from rest_framework import generics
from .models import Website
from .serializers import WebsiteSerializer


class WebsiteList(generics.ListAPIView):
    queryset = Website.objects.all()
    serializer_class = WebsiteSerializer