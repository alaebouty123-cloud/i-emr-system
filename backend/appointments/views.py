from django.utils import timezone
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from core.permissions import IsAdmin, IsDoctorOrAdmin

from .models import Appointment
from .serializers import AppointmentSerializer


class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.select_related('patient__user', 'doctor__user').all()
    serializer_class = AppointmentSerializer
    filterset_fields = ['status', 'doctor', 'patient']
    ordering_fields = ['appointment_date', 'created_at']

    def get_permissions(self):
        if self.action in ('destroy',):
            return [IsAdmin()]
        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user
        qs = self.queryset
        if user.role == 'admin':
            return qs
        if user.role == 'doctor' and hasattr(user, 'doctor_profile'):
            return qs.filter(doctor=user.doctor_profile)
        if user.role == 'patient' and hasattr(user, 'patient_profile'):
            return qs.filter(patient=user.patient_profile)
        return Appointment.objects.none()

    def perform_create(self, serializer):
        user = self.request.user
        if user.role == 'patient' and hasattr(user, 'patient_profile'):
            serializer.save(patient=user.patient_profile)
        else:
            serializer.save()

    @action(detail=False, methods=['get'])
    def upcoming(self, request):
        now = timezone.now()
        qs = self.get_queryset().filter(appointment_date__gte=now, status__in=['scheduled', 'confirmed'])
        serializer = self.get_serializer(qs[:10], many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'], permission_classes=[IsDoctorOrAdmin])
    def today(self, request):
        today = timezone.localdate()
        qs = self.get_queryset().filter(appointment_date__date=today)
        serializer = self.get_serializer(qs, many=True)
        return Response(serializer.data)
