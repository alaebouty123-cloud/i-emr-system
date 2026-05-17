from django.contrib import admin

from .models import MedicalFile, PatientProfile


@admin.register(PatientProfile)
class PatientProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'blood_type', 'created_at')
    search_fields = ('user__username', 'user__email')


@admin.register(MedicalFile)
class MedicalFileAdmin(admin.ModelAdmin):
    list_display = ('title', 'patient', 'uploaded_at')
