from django.db import models
from django.conf import settings
from tickets.models import Ticket


class Comment(models.Model):
    class Meta:
        
        ordering = ['-created_at']

    ticket = models.ForeignKey(
        Ticket, 
        on_delete=models.CASCADE, 
        related_name='comments'
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE
        )
    body = models.TextField()
    # Critical for (Agent private notes)
    is_internal = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)