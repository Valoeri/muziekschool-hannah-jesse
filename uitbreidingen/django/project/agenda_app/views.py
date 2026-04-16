from django.shortcuts import render
from .models import Activiteit
def agenda_overzicht(request):
    activiteiten = Activiteit.objects.all()
    return render(request, 'agenda_django.html', {'activiteiten': activiteiten})
