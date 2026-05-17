from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from core.permissions import IsDoctorOrAdmin

from .predictor import predict_disease
from .serializers import SymptomPredictionSerializer


class PredictDiseaseView(APIView):
    permission_classes = [IsAuthenticated, IsDoctorOrAdmin]

    def post(self, request):
        serializer = SymptomPredictionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        result = predict_disease(serializer.validated_data)
        return Response(result)
