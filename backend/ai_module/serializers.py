from rest_framework import serializers


class SymptomPredictionSerializer(serializers.Serializer):
    fever = serializers.BooleanField(default=False)
    cough = serializers.BooleanField(default=False)
    fatigue = serializers.BooleanField(default=False)
    headache = serializers.BooleanField(default=False)
