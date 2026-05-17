from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import LaboratoryAnalysisViewSet

router = DefaultRouter()
router.register('', LaboratoryAnalysisViewSet, basename='analyses')

urlpatterns = [
    path('', include(router.urls)),
]
