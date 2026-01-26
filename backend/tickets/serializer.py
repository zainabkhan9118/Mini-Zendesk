from rest_framework import serializers
from .models import Ticket

class TicketSerializer(serializers.ModelSerializer):
    # We make requester read-only so it's automatically set to the logged-in user
    requester_name = serializers.ReadOnlyField(source='requester.username')

    class Meta:
        model = Ticket
        fields = [
            'id', 'subject', 'description', 'status', 
            'priority', 'requester', 'requester_name', 
            'created_at', 'updated_at'
        ]
        read_only_fields = ['requester', 'status']