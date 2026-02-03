from rest_framework import viewsets, permissions
from rest_framework.parsers import MultiPartParser, FormParser

from rest_framework.exceptions import PermissionDenied
from .models import Attachment
from .serializers import AttachmentSerializer


class AttachmentViewSet(viewsets.ModelViewSet):
    queryset = Attachment.objects.all()
    serializer_class = AttachmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    # REQUIRED: Tells DRF how to parse files
    parser_classes = (MultiPartParser, FormParser)

    def perform_create(self, serializer):
        ticket = serializer.validated_data['ticket']
        user = self.request.user

        # Requesters only upload to their OWN tickets
        if user.role == 'REQUESTER' and ticket.requester != user:
            raise PermissionDenied("You cannot attach files to a ticket you don't own.")
        
        serializer.save(uploaded_by=user)