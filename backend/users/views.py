from rest_framework import generics, permissions, status, viewsets
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .serializers import UserSerializer, UserRegistrationSerializer
from .models import User 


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


class IsAdminUser(permissions.BasePermission):
    """
    Custom permission to only allow Admins to edit or delete users.
    """
    def has_permission(self, request, view):
        # Admins have full access; others can only list (GET) if authenticated
        if request.user.is_authenticated and request.user.role == 'ADMIN':
            return True
        return request.method in permissions.SAFE_METHODS
    

# This ViewSet enables the Assignee Dropdown 
class UserViewSet(viewsets.ModelViewSet): 
    """
    ViewSet to manage users. 
    - Requesters/Agents: Read-only (to see who is assigned).
    - Admins: Full CRUD (Create, Update, Delete agents).
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminUser]
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['role']

    def perform_create(self, serializer):
        # When an Admin creates a user here, we can default them to AGENT
        serializer.save(role='AGENT')

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        # Prevent Admin from deleting themselves accidentally during demo
        if instance == request.user:
            return Response(
                {"error": "You cannot delete your own admin account."}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        return super().destroy(request, *args, **kwargs)