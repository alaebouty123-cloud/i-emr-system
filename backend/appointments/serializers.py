from rest_framework import serializers

from doctors.serializers import DoctorProfileSerializer
from patients.serializers import PatientProfileSerializer

from .models import Appointment


class AppointmentSerializer(serializers.ModelSerializer):
    patient_detail = PatientProfileSerializer(source='patient', read_only=True)
    doctor_detail = DoctorProfileSerializer(source='doctor', read_only=True)

    class Meta:
        model = Appointment
        fields = (
            'id', 'patient', 'doctor', 'patient_detail', 'doctor_detail',
            'appointment_date', 'status', 'reason', 'notes',
            'created_at', 'updated_at',
        )
        read_only_fields = ('id', 'created_at', 'updated_at')
