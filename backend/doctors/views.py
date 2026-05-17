from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from core.permissions import IsAdmin, IsDoctor, IsDoctorOrAdmin

from .models import DoctorProfile
from .serializers import DoctorCreateSerializer, DoctorProfileSerializer


class DoctorProfileViewSet(viewsets.ModelViewSet):
    queryset = DoctorProfile.objects.select_related('user').all()
    serializer_class = DoctorProfileSerializer
    search_fields = ['user__username', 'specialization', 'user__first_name', 'user__last_name']
    filterset_fields = ['specialization']

    def get_permissions(self):
        if self.action == 'list' or self.action == 'retrieve':
            return [IsAuthenticated()]
        if self.action in ('create', 'destroy', 'admin_create'):
            return [IsAdmin()]
        if self.action in ('update', 'partial_update'):
            return [IsDoctorOrAdmin()]
        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user
        if user.role in ('admin', 'patient') or self.action in ('list', 'retrieve'):
            return self.queryset
        if user.role == 'doctor' and hasattr(user, 'doctor_profile'):
            return self.queryset.filter(pk=user.doctor_profile.pk)
        return DoctorProfile.objects.none()

    @action(detail=False, methods=['post'], permission_classes=[IsAdmin])
    def admin_create(self, request):
        serializer = DoctorCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        profile = serializer.save()
        return Response(DoctorProfileSerializer(profile).data, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=['get'], permission_classes=[IsDoctor])
    def me(self, request):
        return Response(DoctorProfileSerializer(request.user.doctor_profile).data)
