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
    PRIORITY_CHOICES = (
        ('LOW', 'Low'), 
        ('MEDIUM', 'Medium'), 
        ('HIGH', 'High'), 
        ('URGENT', 'Urgent')
    )

    subject = models.CharField(max_length=255) 
    description = models.TextField()
    status = models.CharField(
        max_length=10, 
        choices=STATUS_CHOICES, 
        default='NEW'
    ) 
    priority = models.CharField(
        max_length=10, 
        choices=PRIORITY_CHOICES, 
        default='LOW'
    )
    
    #  Category tagging 
    category = models.CharField(max_length=50, default='GENERAL') 

    # RELATIONSHIPS
    requester = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='requested_tickets'
    ) 
    
    # Assignment & Ownership 
    # null=True allows a ticket to exist without an agent initially
    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True, 
        related_name='assigned_tickets'
    ) 

    created_at = models.DateTimeField(auto_now_add=True) 
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"#{self.id} - {self.subject}"