# Intelligent Electronic Medical Record System (I-EMR)

Production-ready biomedical web platform for managing electronic medical records with JWT authentication, role-based access control, and an AI-assisted symptom analysis module.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Backend | Django 5, Django REST Framework, SimpleJWT |
| Frontend | React 18, Vite, TailwindCSS, Chart.js |
| Database | PostgreSQL 16 |
| AI | scikit-learn DecisionTreeClassifier |
| DevOps | Docker, Docker Compose |

## Features

- **Authentication**: JWT login/register, token refresh, role-based routes
- **Roles**: Admin, Doctor, Patient
- **Modules**: Patients, doctors, appointments, consultations, prescriptions, lab analyses
- **Dashboard**: Role-specific analytics and charts
- **AI Assistant**: Symptom → disease prediction (fever, cough, fatigue, headache)
- **PDF Export**: Prescription download via ReportLab
- **File uploads**: Medical files and lab reports
- **UI**: Responsive medical dashboard, dark/light mode

## Quick Start

```bash
cd i-emr
docker compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000/api |
| Django Admin | http://localhost:8000/admin |

**Default admin** (created on first run): `admin` / `admin123`

## Project Structure

```
i-emr/
├── backend/                 # Django REST API
│   ├── config/              # Settings, URLs
│   ├── accounts/            # User model, JWT auth
│   ├── patients/            # Patient profiles, files
│   ├── doctors/             # Doctor profiles
│   ├── appointments/
│   ├── consultations/
│   ├── prescriptions/       # PDF export
│   ├── analyses/            # Lab results
│   ├── ai_module/           # ML predictor + CSV dataset
│   └── dashboard/           # Statistics API
├── frontend/                # React SPA
└── docker-compose.yml
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login/` | JWT login |
| POST | `/api/auth/register/` | Register patient/doctor |
| POST | `/api/auth/refresh/` | Refresh token |
| GET | `/api/auth/me/` | Current user |
| CRUD | `/api/patients/` | Patient management |
| CRUD | `/api/doctors/` | Doctor management |
| CRUD | `/api/appointments/` | Appointments |
| CRUD | `/api/consultations/` | Consultations |
| CRUD | `/api/prescriptions/` | Prescriptions |
| GET | `/api/prescriptions/{id}/export_pdf/` | PDF download |
| CRUD | `/api/analyses/` | Lab analyses |
| POST | `/api/ai/predict/` | AI disease prediction |
| GET | `/api/dashboard/stats/` | Dashboard metrics |

## AI Module

Trained on `backend/ai_module/data/symptoms_dataset.csv` using `DecisionTreeClassifier`.

**Input symptoms** (boolean): fever, cough, fatigue, headache  
**Output**: flu, covid-19, migraine, infection (with confidence scores)

> For educational use only. Not a substitute for professional medical diagnosis.

## Development

### Backend only

```bash
cd backend
pip install -r requirements.txt
export POSTGRES_HOST=localhost
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

### Frontend only

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed.

## Security Notes

- Change `DJANGO_SECRET_KEY` in production
- Set `DEBUG=False` for production deployments
- Use HTTPS and secure cookie settings
- AI predictions are assistive only

## License

Academic / educational project — Biomedical Final Module.
