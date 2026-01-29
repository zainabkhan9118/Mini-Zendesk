"""URL configuration for core project."""

from django.contrib import admin
from django.urls import path, include

from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from users.views import MeView, RegisterView

# Admin URLs
admin_patterns = [
    path("admin/", admin.site.urls),
]

# Authentication URLs
auth_patterns = [
    path("api/auth/login/", 
         TokenObtainPairView.as_view(), 
         name="token_obtain_pair"),

    path("api/auth/refresh/", 
         TokenRefreshView.as_view(), 
         name="token_refresh"),

    path("api/auth/register/", 
         RegisterView.as_view(), 
         name="register"),

    path("api/auth/me/", 
         MeView.as_view(), 
         name="me"),
]

# Ticket URLs
ticket_patterns = [
    path("api/tickets/", include("tickets.urls")),
]

# Comment URLs
comment_patterns = [
    path("api/comments/", include("comments.urls")),
]

attachment_patterns = [
    path("api/attachments/", include("attachments.urls")),
]

# API Documentation URLs
documentation_patterns = [
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path(
        "api/docs/",    
        SpectacularSwaggerView.as_view(url_name="schema"),
        name="swagger-ui",
    ),
]

# User URLs
user_patterns = [
    # Change "api/" to "api/users/"
    path("api/users/", include("users.urls")), 
]

urlpatterns = (admin_patterns + 
               auth_patterns + 
               ticket_patterns +
               comment_patterns +
               documentation_patterns + 
               attachment_patterns +
               user_patterns)
