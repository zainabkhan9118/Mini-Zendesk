from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MeView, RegisterView, UserViewSet

# 1. Create a router and register our viewsets.
router = DefaultRouter()
router.register(r'', UserViewSet, basename='user')

urlpatterns = [
    # 2. Existing manual paths
    path('me/', MeView.as_view(), name='users-me'),
    path('register/', RegisterView.as_view(), name='users-register'),
    
    # 3. The router-generated paths for /api/users/
    path('', include(router.urls)),
]