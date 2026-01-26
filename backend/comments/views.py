from rest_framework import viewsets, permissions
from .models import Comment
from .serializers import CommentSerializer

class CommentViewSet(viewsets.ModelViewSet):
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        ticket_id = self.request.query_params.get('ticket')
        if not ticket_id:
            return Comment.objects.none()
            
        queryset = Comment.objects.filter(ticket_id=ticket_id)
        
        # Hide internal notes from Requesters
        if self.request.user.role == 'REQUESTER':
            return queryset.filter(is_internal=False)
        return queryset

    def perform_create(self, serializer):
        # Automatically set the author to the logged-in user
        serializer.save(author=self.request.user)