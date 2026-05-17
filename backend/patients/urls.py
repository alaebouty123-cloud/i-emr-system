from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import MedicalFileViewSet, PatientProfileViewSet

router = DefaultRouter()
router.register('', PatientProfileViewSet, basename='patients')
router.register('files', MedicalFileViewSet, basename='patient-files')

urlpatterns = [
    path('', include(router.urls)),
]
