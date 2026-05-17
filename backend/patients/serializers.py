from django.contrib.auth import get_user_model
from rest_framework import serializers

from accounts.serializers import UserSerializer

from .models import MedicalFile, PatientProfile

User = get_user_model()


class PatientProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = PatientProfile
        fields = (
            'id', 'user', 'full_name', 'blood_type', 'allergies',
            'medical_history', 'emergency_contact', 'emergency_phone',
            'created_at', 'updated_at',
        )
        read_only_fields = ('id', 'created_at', 'updated_at')

    def get_full_name(self, obj):
        return obj.user.get_full_name() or obj.user.username


class PatientCreateSerializer(serializers.Serializer):
    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)
    first_name = serializers.CharField(required=False, allow_blank=True)
    last_name = serializers.CharField(required=False, allow_blank=True)
    phone = serializers.CharField(required=False, allow_blank=True)
    date_of_birth = serializers.DateField(required=False, allow_null=True)
    gender = serializers.CharField(required=False, allow_blank=True)
    address = serializers.CharField(required=False, allow_blank=True)
    blood_type = serializers.CharField(required=False)
    allergies = serializers.CharField(required=False, allow_blank=True)
    medical_history = serializers.CharField(required=False, allow_blank=True)

    def create(self, validated_data):
        profile_fields = {
            'blood_type': validated_data.pop('blood_type', PatientProfile.BloodType.UNKNOWN),
            'allergies': validated_data.pop('allergies', ''),
            'medical_history': validated_data.pop('medical_history', ''),
        }
        password = validated_data.pop('password')
        user = User(role=User.Role.PATIENT, **validated_data)
        user.set_password(password)
        user.save()
        profile, _ = PatientProfile.objects.update_or_create(user=user, defaults=profile_fields)
        return profile


class MedicalFileSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicalFile
        fields = ('id', 'patient', 'title', 'file', 'description', 'uploaded_at')
        read_only_fields = ('id', 'patient', 'uploaded_at')
