from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

User = get_user_model()


class Command(BaseCommand):
    help = 'Seeds the database with a Requester, Agent, and Admin user'

    def handle(self, *args, **kwargs):
        # 1. Clear existing users to prevent duplicates during testing
        User.objects.all().exclude(is_superuser=True).delete()

        # 2. Create the Requester (Can only see own tickets)
        User.objects.create_user(
            username='requester1',
            email='requester@gmail.com',
            password='password123',
            role='REQUESTER'
        )

        # 3. Create the Agent (Can view/assign all tickets)
        User.objects.create_user(
            username='agent1',
            email='agent@gmail.com',
            password='password123',
            role='AGENT'
        )

        # 4. Create the Admin (Manage users + Agent capabilities)
        User.objects.create_user(
            username='admin1',
            email='admin@gmail.com',
            password='password123',
            role='ADMIN'
        )

        self.stdout.write(self.style.SUCCESS('Successfully seeded 3 roles!'))