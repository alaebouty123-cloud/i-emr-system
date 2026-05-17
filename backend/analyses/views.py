from django.db.models import Q
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from core.permissions import IsDoctorOrAdmin

from .models import LaboratoryAnalysis
from .serializers import LaboratoryAnalysisSerializer


class LaboratoryAnalysisViewSet(viewsets.ModelViewSet):
    queryset = LaboratoryAnalysis.objects.select_related('patient__user', 'doctor__user').all()
    serializer_class = LaboratoryAnalysisSerializer
    filterset_fields = ['patient', 'status']

    def get_permissions(self):
        if self.action in ('create', 'update', 'partial_update', 'destroy'):
            return [IsDoctorOrAdmin()]
        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return self.queryset
        if user.role == 'doctor' and hasattr(user, 'doctor_profile'):
            return self.queryset.filter(
                Q(doctor=user.doctor_profile) | Q(doctor__isnull=True),
            )
        if user.role == 'patient' and hasattr(user, 'patient_profile'):
            return self.queryset.filter(patient=user.patient_profile)
        return LaboratoryAnalysis.objects.none()

    def perform_create(self, serializer):
        user = self.request.user
        if user.role == 'doctor' and hasattr(user, 'doctor_profile'):
            serializer.save(doctor=user.doctor_profile)
        else:
            serializer.save()
