from rest_framework import serializers

from consultations.serializers import ConsultationSerializer

from .models import Prescription


class PrescriptionSerializer(serializers.ModelSerializer):
    consultation_detail = ConsultationSerializer(source='consultation', read_only=True)

    class Meta:
        model = Prescription
        fields = (
            'id', 'consultation', 'consultation_detail', 'medications',
            'dosage_instructions', 'duration', 'notes', 'issued_at',
        )
        read_only_fields = ('id', 'issued_at')
