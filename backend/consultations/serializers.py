from rest_framework import serializers

from doctors.serializers import DoctorProfileSerializer
from patients.serializers import PatientProfileSerializer

from .models import Consultation


class ConsultationSerializer(serializers.ModelSerializer):
    patient_detail = PatientProfileSerializer(source='patient', read_only=True)
    doctor_detail = DoctorProfileSerializer(source='doctor', read_only=True)

    class Meta:
        model = Consultation
        fields = (
            'id', 'patient', 'doctor', 'appointment', 'patient_detail', 'doctor_detail',
            'consultation_date', 'symptoms', 'diagnosis', 'notes',
            'treatment_plan', 'ai_prediction',
        )
        read_only_fields = ('id', 'consultation_date')
