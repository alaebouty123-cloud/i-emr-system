from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from core.permissions import IsDoctorOrAdmin

from .models import Consultation
from .serializers import ConsultationSerializer


class ConsultationViewSet(viewsets.ModelViewSet):
    queryset = Consultation.objects.select_related('patient__user', 'doctor__user').all()
    serializer_class = ConsultationSerializer
    filterset_fields = ['patient', 'doctor']
    search_fields = ['diagnosis', 'symptoms']

    def get_permissions(self):
        if self.action in ('create', 'update', 'partial_update', 'destroy'):
            return [IsDoctorOrAdmin()]
        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return self.queryset
        if user.role == 'doctor' and hasattr(user, 'doctor_profile'):
            return self.queryset.filter(doctor=user.doctor_profile)
        if user.role == 'patient' and hasattr(user, 'patient_profile'):
            return self.queryset.filter(patient=user.patient_profile)
        return Consultation.objects.none()

    def perform_create(self, serializer):
        user = self.request.user
        if user.role == 'doctor' and hasattr(user, 'doctor_profile'):
            serializer.save(doctor=user.doctor_profile)
        else:
            serializer.save()

    @action(detail=False, methods=['get'], permission_classes=[IsDoctorOrAdmin])
    def recent(self, request):
        qs = self.get_queryset()[:10]
        return Response(self.get_serializer(qs, many=True).data)
