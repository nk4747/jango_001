from django.shortcuts import render
from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import RegisterSerializer

def home(request):
    return render(request, 'main.html', {'title': 'Главная'})  # Или отдельный home.html

def register_page(request):
    # Просто отдаём HTML-шаблон. Логика регистрации — в DRF API
    return render(request, 'register.html')

class RegisterAPIView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        request=RegisterSerializer,
        responses={201: None},
        summary='Регистрация нового пользователя',
    )
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {'detail': 'Пользователь создан'},
            status=status.HTTP_201_CREATED,
        )