#!/bin/sh
set -e

echo "Waiting for PostgreSQL..."
while ! python -c "
import socket, os
s = socket.socket()
try:
    s.connect((os.environ.get('POSTGRES_HOST','postgres'), int(os.environ.get('POSTGRES_PORT','5432'))))
    s.close()
    exit(0)
except Exception:
    exit(1)
" 2>/dev/null; do
  sleep 1
done

echo "Creating migrations..."
python manage.py makemigrations accounts patients doctors appointments consultations prescriptions analyses --noinput --skip-checks 2>/dev/null || true

echo "Running migrations..."
python manage.py migrate --noinput

echo "Training AI model if needed..."
python -c "from ai_module.predictor import load_model; load_model()"

if [ "$CREATE_SUPERUSER" = "true" ]; then
  python manage.py shell -c "
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@iemr.local', 'admin123')
    print('Superuser admin created.')
"
fi

echo "Collecting static files..."
python manage.py collectstatic --noinput

echo "Starting server..."
exec gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3
