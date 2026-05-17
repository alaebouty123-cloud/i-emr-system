from pathlib import Path

import joblib
import pandas as pd
from sklearn.tree import DecisionTreeClassifier

MODEL_PATH = Path(__file__).resolve().parent / 'data' / 'symptom_model.joblib'
DATASET_PATH = Path(__file__).resolve().parent / 'data' / 'symptoms_dataset.csv'

FEATURE_COLUMNS = ['fever', 'cough', 'fatigue', 'headache']
_model = None


def train_model():
    df = pd.read_csv(DATASET_PATH)
    X = df[FEATURE_COLUMNS]
    y = df['disease']
    classifier = DecisionTreeClassifier(random_state=42, max_depth=6)
    classifier.fit(X, y)
    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(classifier, MODEL_PATH)
    return classifier


def load_model():
    global _model
    if _model is not None:
        return _model
    if MODEL_PATH.exists():
        _model = joblib.load(MODEL_PATH)
    else:
        _model = train_model()
    return _model


def predict_disease(symptoms: dict) -> dict:
    model = load_model()
    features = [[
        int(bool(symptoms.get('fever', False))),
        int(bool(symptoms.get('cough', False))),
        int(bool(symptoms.get('fatigue', False))),
        int(bool(symptoms.get('headache', False))),
    ]]
    prediction = model.predict(features)[0]
    probabilities = {}
    if hasattr(model, 'predict_proba'):
        classes = model.classes_
        probs = model.predict_proba(features)[0]
        probabilities = {cls: round(float(p) * 100, 2) for cls, p in zip(classes, probs)}
    return {
        'predicted_disease': prediction,
        'confidence_scores': probabilities,
        'symptoms_input': symptoms,
        'disclaimer': 'AI suggestion only. Clinical diagnosis must be confirmed by a licensed physician.',
    }
