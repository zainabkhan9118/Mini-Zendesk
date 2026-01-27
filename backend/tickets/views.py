from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import generics, permissions, filters
from .models import Ticket
from .serializers import TicketSerializer


class TicketListCreateView(generics.ListCreateAPIView):
    serializer_class = TicketSerializer
    permission_classes = [permissions.IsAuthenticated]

    filter_backends = [DjangoFilterBackend, filters.SearchFilter]  
    filterset_fields = ['status', 'priority', 'assigned_to']
    search_fields = ['subject', 'description']

    def get_queryset(self):
        user = self.request.user
        # Agents/Admins see all tickets; Requesters only see their own
        if user.role in ['AGENT', 'ADMIN']:
            return Ticket.objects.all()
        return Ticket.objects.filter(requester=user)

    def perform_create(self, serializer):
        # Automatically set the requester to the current user
        serializer.save(requester=self.request.user)


class TicketDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Ticket.objects.all()
    serializer_class = TicketSerializer
    permission_classes = [permissions.IsAuthenticated]