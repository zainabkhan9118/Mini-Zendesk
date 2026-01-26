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
        read_only_fields = ['requester']

    def validate_status(self, value):
        user = self.context['request'].user
        if user.role == 'REQUESTER':
             # If role is REQUESTER, they cannot change status from what it is.
             # However, in a serializer update, we might not have easy access to the instance's previous value in field validation without lookup.
             # Easier: check if instance exists and value is different.
             if self.instance and self.instance.status != value:
                 raise serializers.ValidationError("Requesters cannot change ticket status.")
        return value