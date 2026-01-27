from rest_framework import generics, permissions, status, viewsets
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .serializers import UserSerializer, UserRegistrationSerializer
from .models import User # Added this to fix your current NameError

class MeView(generics.RetrieveAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

class RegisterView(generics.CreateAPIView):
    serializer_class = UserRegistrationSerializer
    permission_classes = [permissions.AllowAny]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        return Response({
            'user': UserSerializer(user).data,
            'message': 'User registered successfully'
        }, status=status.HTTP_201_CREATED)

# This ViewSet enables the Assignee Dropdown for Day 9
class UserViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet to list users. Used by the frontend to find Agents for assignment.
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    # Only authenticated users (Agents/Admins) should list users
    permission_classes = [permissions.IsAuthenticated]
    
    # Enable role-based filtering for Day 9 & 10 
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['role']