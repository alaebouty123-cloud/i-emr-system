from io import BytesIO

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


def generate_prescription_pdf(prescription):
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4, rightMargin=40, leftMargin=40, topMargin=40, bottomMargin=40)
    styles = getSampleStyleSheet()
    story = []

    story.append(Paragraph('<b>Intelligent EMR System</b>', styles['Title']))
    story.append(Paragraph('Medical Prescription', styles['Heading2']))
    story.append(Spacer(1, 12))

    patient = prescription.consultation.patient.user
    doctor = prescription.consultation.doctor.user
    data = [
        ['Patient', patient.get_full_name() or patient.username],
        ['Doctor', f'Dr. {doctor.get_full_name() or doctor.username}'],
        ['Date', prescription.issued_at.strftime('%Y-%m-%d %H:%M')],
        ['Diagnosis', prescription.consultation.diagnosis or 'N/A'],
    ]
    table = Table(data, colWidths=[120, 350])
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#e0f2fe')),
        ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.grey),
        ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
        ('PADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(table)
    story.append(Spacer(1, 16))
    story.append(Paragraph('<b>Medications</b>', styles['Heading3']))
    story.append(Paragraph(prescription.medications.replace('\n', '<br/>'), styles['Normal']))
    story.append(Spacer(1, 8))
    story.append(Paragraph(f'<b>Dosage:</b> {prescription.dosage_instructions or "As directed"}', styles['Normal']))
    story.append(Paragraph(f'<b>Duration:</b> {prescription.duration or "N/A"}', styles['Normal']))
    if prescription.notes:
        story.append(Spacer(1, 8))
        story.append(Paragraph(f'<b>Notes:</b> {prescription.notes}', styles['Normal']))

    doc.build(story)
    buffer.seek(0)
    return buffer
