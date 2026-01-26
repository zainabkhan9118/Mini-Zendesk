from django.db import models
from django.conf import settings

class Ticket(models.Model):
    STATUS_CHOICES = (
        ('NEW', 'New'),
        ('OPEN', 'Open'),
        ('PENDING', 'Pending'),
        ('SOLVED', 'Solved'),
        ('CLOSED', 'Closed'),
    )
    PRIORITY_CHOICES = (('LOW', 'Low'), ('MEDIUM', 'Medium'), ('HIGH', 'High'), ('URGENT', 'Urgent'))

    subject = models.CharField(max_length=255) 
    description = models.TextField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='NEW') 
    priority = models.CharField(max_length=10, choices=PRIORITY_CHOICES, default='LOW')
    requester = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='requested_tickets') 
    created_at = models.DateTimeField(auto_now_add=True) 
    updated_at = models.DateTimeField(auto_now=True) 