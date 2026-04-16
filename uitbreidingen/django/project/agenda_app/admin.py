from django.contrib import admin
from .models import Activiteit
@admin.register(Activiteit)
class ActiviteitAdmin(admin.ModelAdmin):
    list_display = ('datum', 'begintijd', 'eindtijd', 'omschrijving', 'kosten')
    search_fields = ('omschrijving',)
