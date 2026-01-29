from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TicketViewSet

# Create a router and register the ViewSet
router = DefaultRouter()
router.register(r'', TicketViewSet, basename='ticket')

urlpatterns = [
    # This includes the list, detail, and our custom /summary/ action
    path('', include(router.urls)),
]