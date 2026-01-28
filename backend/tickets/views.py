from rest_framework import viewsets, permissions, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Count, Q
from django_filters.rest_framework import DjangoFilterBackend
from .models import Ticket
from .serializers import TicketSerializer
from .permissions import TicketPermissions


class TicketViewSet(viewsets.ModelViewSet):
    serializer_class = TicketSerializer
    permission_classes = [permissions.IsAuthenticated, TicketPermissions]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['status', 'priority', 'assigned_to']
    search_fields = ['subject', 'description']

    def get_queryset(self):
        user = self.request.user
        # Agents see all; Requesters see their own 
        if user.role in ['AGENT', 'ADMIN']:
            return Ticket.objects.all().order_by('-created_at')
        return Ticket.objects.filter(requester=user).order_by('-created_at')

    def perform_create(self, serializer):
        #  Automatically set requester 
        serializer.save(requester=self.request.user)

    # ---  Summary Stats ---
    @action(detail=False, methods=['get'])
    def summary(self, request):
        """
        Provides counts by status using annotated counts (not N+1)
        """
        qs = self.get_queryset()
        
        # If an agent wants their specific queue counts for 
        if request.query_params.get('my_queue') == 'true':
            qs = qs.filter(assigned_to=request.user)

        stats = qs.aggregate(
            total=Count('id'),
            new=Count('id', filter=Q(status='NEW')),
            open=Count('id', filter=Q(status='OPEN')),
            pending=Count('id', filter=Q(status='PENDING')),
            solved=Count('id', filter=Q(status='SOLVED')),
            urgent=Count('id', filter=Q(priority='URGENT'))
        )
        return Response(stats)