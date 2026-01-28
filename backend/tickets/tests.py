import pytest
from rest_framework import status
from .models import Ticket
from comments.models import Comment
from django.contrib.auth import get_user_model

User = get_user_model()


@pytest.mark.django_db
class TestTicketPermissions:
    
    # 1. Test Requester Isolation (Cannot see others' tickets)
    def test_requester_cannot_view_others_tickets(self, api_client):
        user_a = User.objects.create_user(username='user_a', role='REQUESTER')
        user_b = User.objects.create_user(username='user_b', role='REQUESTER')
        ticket_b = Ticket.objects.create(
            subject="B's Ticket", 
            requester=user_b
            )
        
        api_client.force_authenticate(user=user_a)
        response = api_client.get(f'/api/tickets/{ticket_b.id}/')
        assert response.status_code == status.HTTP_404_NOT_FOUND 

    # 2. Test Agent can see all tickets
    def test_agent_can_view_all_tickets(self, api_client):
        agent = User.objects.create_user(username='agent', role='AGENT')
        requester = User.objects.create_user(username='req', role='REQUESTER')
        Ticket.objects.create(subject="Ticket 1", requester=requester)
        
        api_client.force_authenticate(user=agent)
        response = api_client.get('/api/tickets/')
        assert response.status_code == status.HTTP_200_OK
        assert len(response.data['results']) >= 1 

    # 3. Test Internal Note Visibility (Hidden from Requester)
    def test_requester_cannot_see_internal_notes(self, api_client):
        requester = User.objects.create_user(username='req', role='REQUESTER')
        agent = User.objects.create_user(username='agent', role='AGENT')
        ticket = Ticket.objects.create(subject="Test", requester=requester)
        Comment.objects.create(
            ticket=ticket, 
            author=agent, 
            body="Secret Note", 
            is_internal=True
            )
        
        api_client.force_authenticate(user=requester)
        response = api_client.get(f'/api/comments/?ticket={ticket.id}')
        results = response.data.get('results', response.data)
        # Ensure the internal note is not in the list 
        for comment in results:
            assert comment['is_internal'] is False

    # 4.  Test Edit Rules (Blocked after Solved)
    def test_cannot_edit_solved_ticket(self, api_client):
        requester = User.objects.create_user(username='req', role='REQUESTER')
        ticket = Ticket.objects.create(
            subject="Fix me", 
            status='SOLVED', 
            requester=requester
            )
        
        api_client.force_authenticate(user=requester)
        response = api_client.patch(
            f'/api/tickets/{ticket.id}/', {'subject': 'Changed'}
            )
        assert response.status_code == status.HTTP_403_FORBIDDEN   

    # 5. Test Ticket Creation
    def test_ticket_creation_defaults_to_new(self, api_client):
        requester = User.objects.create_user(username='req', role='REQUESTER')
        api_client.force_authenticate(user=requester)
        data = {
            "subject": "Help", 
            "description": "Broken", 
            "priority": "MEDIUM", 
            "category": "TECH"
            }
        response = api_client.post('/api/tickets/', data)
        assert response.data['status'] == 'NEW' 

    # 6.  Test Assignment Permission (Requester cannot assign)
    def test_requester_cannot_assign_ticket(self, api_client):
        requester = User.objects.create_user(username='req', role='REQUESTER')
        agent = User.objects.create_user(username='agent', role='AGENT')
        ticket = Ticket.objects.create(subject="Test", requester=requester)
        
        api_client.force_authenticate(user=requester)
        response = api_client.patch(
            f'/api/tickets/{ticket.id}/', {'assigned_to': agent.id}
            )
        assert response.status_code == status.HTTP_403_FORBIDDEN 
        

