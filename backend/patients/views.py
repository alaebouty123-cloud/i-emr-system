from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from core.permissions import IsAdmin, IsDoctorOrAdmin, IsPatient

from .models import MedicalFile, PatientProfile
from .serializers import MedicalFileSerializer, PatientCreateSerializer, PatientProfileSerializer


class PatientProfileViewSet(viewsets.ModelViewSet):
    queryset = PatientProfile.objects.select_related('user').all()
    serializer_class = PatientProfileSerializer
    search_fields = ['user__username', 'user__first_name', 'user__last_name', 'user__email']
    filterset_fields = ['blood_type']

    def get_permissions(self):
        if self.action in ('create', 'destroy', 'admin_create'):
            return [IsAdmin()]
        if self.action in ('list', 'retrieve', 'update', 'partial_update'):
            return [IsDoctorOrAdmin()]
        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin' or user.role == 'doctor':
            return self.queryset
        if user.role == 'patient' and hasattr(user, 'patient_profile'):
            return self.queryset.filter(pk=user.patient_profile.pk)
        return PatientProfile.objects.none()

    @action(detail=False, methods=['post'], permission_classes=[IsAdmin])
    def admin_create(self, request):
        serializer = PatientCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        profile = serializer.save()
        return Response(PatientProfileSerializer(profile).data, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=['get', 'patch'], permission_classes=[IsPatient])
    def me(self, request):
        profile = request.user.patient_profile
        if request.method == 'GET':
            return Response(PatientProfileSerializer(profile).data)
        serializer = PatientProfileSerializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class MedicalFileViewSet(viewsets.ModelViewSet):
    queryset = MedicalFile.objects.select_related('patient__user').all()
    serializer_class = MedicalFileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role in ('admin', 'doctor'):
            return self.queryset
        if user.role == 'patient' and hasattr(user, 'patient_profile'):
            return self.queryset.filter(patient=user.patient_profile)
        return MedicalFile.objects.none()

    def perform_create(self, serializer):
        user = self.request.user
        if user.role == 'patient':
            serializer.save(patient=user.patient_profile)
        else:
            serializer.save()

    def perform_destroy(self, instance):
        user = self.request.user
        if user.role == 'patient' and instance.patient_id != user.patient_profile.id:
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Vous ne pouvez supprimer que vos propres documents.')
        instance.delete()
