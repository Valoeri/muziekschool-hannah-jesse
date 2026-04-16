from django.db import models
class Activiteit(models.Model):
    datum = models.DateField()
    begintijd = models.TimeField()
    eindtijd = models.TimeField()
    omschrijving = models.CharField(max_length=255)
    kosten = models.CharField(max_length=50)
    class Meta:
        ordering = ['datum', 'begintijd']
    def __str__(self):
        return f"{self.datum} - {self.omschrijving}"
