from django.conf import settings
from django.db import models


class DoctorProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='doctor_profile')
    specialization = models.CharField(max_length=150)
    license_number = models.CharField(max_length=50, blank=True)
    bio = models.TextField(blank=True)
    availability = models.TextField(blank=True, help_text='Weekly schedule or availability notes')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['specialization', 'user__last_name']

    def __str__(self):
        return f'Dr. {self.user.get_full_name() or self.user.username} - {self.specialization}'
