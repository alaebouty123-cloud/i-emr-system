from django.db import models


class Consultation(models.Model):
    patient = models.ForeignKey('patients.PatientProfile', on_delete=models.CASCADE, related_name='consultations')
    doctor = models.ForeignKey('doctors.DoctorProfile', on_delete=models.CASCADE, related_name='consultations')
    appointment = models.ForeignKey(
        'appointments.Appointment', on_delete=models.SET_NULL,
        null=True, blank=True, related_name='consultations',
    )
    consultation_date = models.DateTimeField(auto_now_add=True)
    symptoms = models.TextField(blank=True)
    diagnosis = models.CharField(max_length=255, blank=True)
    notes = models.TextField(blank=True)
    treatment_plan = models.TextField(blank=True)
    ai_prediction = models.CharField(max_length=100, blank=True)

    class Meta:
        ordering = ['-consultation_date']

    def __str__(self):
        return f'Consultation {self.id} - {self.patient} / {self.diagnosis}'
