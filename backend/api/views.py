from django.shortcuts import render

def home(request):
    return render(request, 'main.html', {'title': 'Главная'})  # Или отдельный home.html

def register_page(request):
    # Просто отдаём HTML-шаблон. Логика регистрации — в DRF API
    return render(request, 'register.html')