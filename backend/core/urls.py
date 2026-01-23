"""URL configuration for core project."""

from django.contrib import admin
from django.urls import path, include

from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from users.views import MeView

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

    path("api/auth/me/", 
         MeView.as_view(), 
         name="me"),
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
    path("api/", include("users.urls")),
]

urlpatterns = (admin_patterns + 
               auth_patterns + 
               documentation_patterns + 
               user_patterns)
