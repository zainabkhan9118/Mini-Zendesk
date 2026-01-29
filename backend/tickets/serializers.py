from rest_framework import serializers
from .models import Ticket
from attachments.serializers import AttachmentSerializer


class TicketSerializer(serializers.ModelSerializer):
    requester_name = serializers.ReadOnlyField(source='requester.username')
    #  Show the name of the assigned agent
    assigned_to_name = serializers.ReadOnlyField(source='assigned_to.username')

    # Attachments for a ticket 
    attachments = AttachmentSerializer(many=True, read_only=True)

    class Meta:
        model = Ticket
        fields = [
            'id', 'subject', 'description', 'status', 
            'priority', 'category', 'requester', 'requester_name', 
            'assigned_to', 'assigned_to_name', 'attachments', 'created_at', 
            'updated_at'
        ]
        # Requester is always set automatically in the view
        read_only_fields = ['requester', 'created_at', 'updated_at']

    def validate(self, data):
        user = self.context['request'].user
        instance = self.instance 

        if instance and user.role == 'REQUESTER':
            # If the ticket is already Solved or Closed, block ALL edits 
            if instance.status in ['SOLVED', 'CLOSED']:
                raise serializers.ValidationError(
                    "This ticket is finalized. You cannot make any further changes."
                )

            # Requesters can NEVER change these fields 
            forbidden_fields = ['status', 'priority', 'assigned_to']
            for field in forbidden_fields:
                if field in data and data[field] != getattr(instance, field):
                    raise serializers.ValidationError(
                        {field: f"Requesters are not allowed to change the {field}."}
                    )   
        # Only Agents and Admins can set or change the 'assigned_to' field 
        if 'assigned_to' in data and user.role not in ['AGENT', 'ADMIN']:
            raise serializers.ValidationError(
                 {"assigned_to": "Only agents or admins can assign tickets."}
             )

        return data