from collections import Counter

from django.contrib.auth import get_user_model
from django.db.models import Count
from django.utils import timezone
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from appointments.models import Appointment
from consultations.models import Consultation
from doctors.models import DoctorProfile
from patients.models import PatientProfile
from prescriptions.models import Prescription

User = get_user_model()


class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        if user.role == 'admin':
            return Response(self._admin_stats())
        if user.role == 'doctor':
            return Response(self._doctor_stats(user))
        if user.role == 'patient':
            return Response(self._patient_stats(user))
        return Response({})

    def _admin_stats(self):
        diagnoses = Consultation.objects.exclude(diagnosis='').values_list('diagnosis', flat=True)
        disease_counts = Counter(diagnoses).most_common(5)
        appointments_by_status = dict(
            Appointment.objects.values('status').annotate(count=Count('id')).values_list('status', 'count'),
        )
        return {
            'role': 'admin',
            'patients_count': PatientProfile.objects.count(),
            'doctors_count': DoctorProfile.objects.count(),
            'appointments_count': Appointment.objects.count(),
            'consultations_count': Consultation.objects.count(),
            'appointments_by_status': appointments_by_status,
            'common_diseases': [{'name': d, 'count': c} for d, c in disease_counts],
            'users_by_role': dict(
                User.objects.values('role').annotate(count=Count('id')).values_list('role', 'count'),
            ),
        }

    def _doctor_stats(self, user):
        doctor = user.doctor_profile
        today = timezone.localdate()
        return {
            'role': 'doctor',
            'today_appointments': Appointment.objects.filter(
                doctor=doctor, appointment_date__date=today,
            ).count(),
            'upcoming_appointments': Appointment.objects.filter(
                doctor=doctor, appointment_date__gte=timezone.now(),
                status__in=['scheduled', 'confirmed'],
            ).count(),
            'recent_consultations': Consultation.objects.filter(doctor=doctor).count(),
            'patients_seen': Consultation.objects.filter(doctor=doctor).values('patient').distinct().count(),
        }

    def _patient_stats(self, user):
        patient = user.patient_profile
        return {
            'role': 'patient',
            'upcoming_appointments': Appointment.objects.filter(
                patient=patient, appointment_date__gte=timezone.now(),
                status__in=['scheduled', 'confirmed'],
            ).count(),
            'consultations_count': Consultation.objects.filter(patient=patient).count(),
            'prescriptions_count': Prescription.objects.filter(consultation__patient=patient).count(),
            'analyses_count': patient.analyses.count(),
        }
