from django.urls import path
from .views import agenda_overzicht
urlpatterns = [path('', agenda_overzicht, name='agenda')]
