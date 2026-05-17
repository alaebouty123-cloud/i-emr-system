from django.http import FileResponse
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated

from core.permissions import IsDoctorOrAdmin

from .models import Prescription
from .pdf_export import generate_prescription_pdf
from .serializers import PrescriptionSerializer


class PrescriptionViewSet(viewsets.ModelViewSet):
    queryset = Prescription.objects.select_related(
        'consultation__patient__user', 'consultation__doctor__user',
    ).all()
    serializer_class = PrescriptionSerializer
    filterset_fields = ['consultation']

    def get_permissions(self):
        if self.action in ('create', 'update', 'partial_update', 'destroy'):
            return [IsDoctorOrAdmin()]
        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return self.queryset
        if user.role == 'doctor' and hasattr(user, 'doctor_profile'):
            return self.queryset.filter(consultation__doctor=user.doctor_profile)
        if user.role == 'patient' and hasattr(user, 'patient_profile'):
            return self.queryset.filter(consultation__patient=user.patient_profile)
        return Prescription.objects.none()

    @action(detail=True, methods=['get'])
    def export_pdf(self, request, pk=None):
        prescription = self.get_object()
        pdf_buffer = generate_prescription_pdf(prescription)
        return FileResponse(
            pdf_buffer,
            as_attachment=True,
            filename=f'prescription_{prescription.id}.pdf',
            content_type='application/pdf',
        )
