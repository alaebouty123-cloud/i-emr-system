from django.db import models


class LaboratoryAnalysis(models.Model):
    class Status(models.TextChoices):
        PENDING = 'pending', 'Pending'
        COMPLETED = 'completed', 'Completed'
        REVIEWED = 'reviewed', 'Reviewed'

    patient = models.ForeignKey('patients.PatientProfile', on_delete=models.CASCADE, related_name='analyses')
    doctor = models.ForeignKey(
        'doctors.DoctorProfile', on_delete=models.SET_NULL,
        null=True, blank=True, related_name='ordered_analyses',
    )
    title = models.CharField(max_length=200)
    result = models.TextField(blank=True)
    file = models.FileField(upload_to='lab_analyses/%Y/%m/', blank=True, null=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    analysis_date = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-analysis_date']
        verbose_name_plural = 'laboratory analyses'

    def __str__(self):
        return f'{self.title} - {self.patient}'
