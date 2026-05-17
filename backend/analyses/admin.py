from django.contrib import admin

from .models import LaboratoryAnalysis


@admin.register(LaboratoryAnalysis)
class LaboratoryAnalysisAdmin(admin.ModelAdmin):
    list_display = ('title', 'patient', 'status', 'analysis_date')
    list_filter = ('status',)
