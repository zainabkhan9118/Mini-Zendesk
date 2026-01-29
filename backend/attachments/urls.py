from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AttachmentViewSet 

# 1. Create a router and register our viewset with it.
router = DefaultRouter()
router.register(r'', AttachmentViewSet, basename='attachment')

# 2. The API URLs are now determined automatically by the router.
urlpatterns = [
    path('', include(router.urls)),
]