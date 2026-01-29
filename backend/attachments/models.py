from django.db import models
from django.conf import settings
from tickets.models import Ticket


class Attachment(models.Model):
    ticket = models.ForeignKey(
        Ticket, 
        on_delete=models.CASCADE, 
        related_name='attachments'
    )
    # The file will be stored in your S3 bucket folder
    file = models.FileField(upload_to='ticket_attachments/%Y/%m/%d/')
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"File for Ticket #{self.ticket.id} by {self.uploaded_by.username}"