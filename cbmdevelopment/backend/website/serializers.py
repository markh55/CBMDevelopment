from rest_framework import serializers
from .models import Website, WorkImage


class WorkImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = WorkImage
        fields = ['id', 'image']


class WebsiteSerializer(serializers.ModelSerializer):
    images = WorkImageSerializer(many=True, read_only=True)

    class Meta:
        model = Website
        fields = ['id', 'title', 'description', 'image', 'live_url', 'images']