from django.db import models

class Website(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="OurWork/")
    live_url = models.URLField(blank=True)
    
    class Meta:
        verbose_name = "Work"
        verbose_name_plural = "Our Work"
    
    def __str__(self):
        return self.title

class WorkImage(models.Model):
    work = models.ForeignKey(Website, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to="OurWork/")
    
    def __str__(self):
        return f"Image for {self.work.title}"