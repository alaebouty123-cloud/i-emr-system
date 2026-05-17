from rest_framework import serializers

from doctors.serializers import DoctorProfileSerializer
from patients.serializers import PatientProfileSerializer

from .models import LaboratoryAnalysis


class LaboratoryAnalysisSerializer(serializers.ModelSerializer):
    patient_detail = PatientProfileSerializer(source='patient', read_only=True)
    doctor_detail = DoctorProfileSerializer(source='doctor', read_only=True)

    class Meta:
        model = LaboratoryAnalysis
        fields = (
            'id', 'patient', 'doctor', 'patient_detail', 'doctor_detail',
            'title', 'result', 'file', 'status', 'analysis_date', 'updated_at',
        )
        read_only_fields = ('id', 'analysis_date', 'updated_at')
