from django.db import models


class Prescription(models.Model):
    consultation = models.ForeignKey(
        'consultations.Consultation', on_delete=models.CASCADE, related_name='prescriptions',
    )
    medications = models.TextField(help_text='One medication per line or JSON-like list')
    dosage_instructions = models.TextField(blank=True)
    duration = models.CharField(max_length=100, blank=True)
    notes = models.TextField(blank=True)
    issued_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-issued_at']

    def __str__(self):
        return f'Prescription #{self.id} for consultation {self.consultation_id}'

    @property
    def patient(self):
        return self.consultation.patient

    @property
    def doctor(self):
        return self.consultation.doctor
