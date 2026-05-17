from django.contrib.auth import get_user_model
from rest_framework import serializers

from accounts.serializers import UserSerializer

from .models import DoctorProfile

User = get_user_model()


class DoctorProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = DoctorProfile
        fields = (
            'id', 'user', 'full_name', 'specialization', 'license_number',
            'bio', 'availability', 'created_at', 'updated_at',
        )
        read_only_fields = ('id', 'created_at', 'updated_at')

    def get_full_name(self, obj):
        return obj.user.get_full_name() or obj.user.username


class DoctorCreateSerializer(serializers.Serializer):
    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)
    first_name = serializers.CharField(required=False, allow_blank=True)
    last_name = serializers.CharField(required=False, allow_blank=True)
    phone = serializers.CharField(required=False, allow_blank=True)
    specialization = serializers.CharField()
    license_number = serializers.CharField(required=False, allow_blank=True)
    bio = serializers.CharField(required=False, allow_blank=True)
    availability = serializers.CharField(required=False, allow_blank=True)

    def create(self, validated_data):
        spec_fields = {
            'specialization': validated_data.pop('specialization'),
            'license_number': validated_data.pop('license_number', ''),
            'bio': validated_data.pop('bio', ''),
            'availability': validated_data.pop('availability', ''),
        }
        password = validated_data.pop('password')
        user = User(role=User.Role.DOCTOR, **validated_data)
        user.set_password(password)
        user.save()
        profile, _ = DoctorProfile.objects.update_or_create(user=user, defaults=spec_fields)
        return profile
