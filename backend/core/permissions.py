from rest_framework.permissions import BasePermission


class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'admin'


class IsDoctor(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'doctor'


class IsPatient(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'patient'


class IsDoctorOrAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in ('doctor', 'admin')


class IsAdminOrReadOwn(BasePermission):
    """Admin full access; doctors/patients read own related data via object permissions."""

    def has_permission(self, request, view):
        return request.user.is_authenticated

    def has_object_permission(self, request, view, obj):
        if request.user.role == 'admin':
            return True
        if hasattr(obj, 'user'):
            return obj.user_id == request.user.id
        if hasattr(obj, 'patient') and request.user.role == 'patient':
            return hasattr(request.user, 'patient_profile') and obj.patient_id == request.user.patient_profile.id
        if hasattr(obj, 'doctor') and request.user.role == 'doctor':
            return hasattr(request.user, 'doctor_profile') and obj.doctor_id == request.user.doctor_profile.id
        return False
