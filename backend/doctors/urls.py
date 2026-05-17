from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import DoctorProfileViewSet

router = DefaultRouter()
router.register('', DoctorProfileViewSet, basename='doctors')

urlpatterns = [
    path('', include(router.urls)),
]
