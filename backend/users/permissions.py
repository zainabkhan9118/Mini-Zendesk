from rest_framework import permissions


class IsOwnerOrAgent(permissions.BasePermission):
    """
    Custom permission to only allow owners of an object to edit/view it.
    Agents and Admins can view/edit all.
    """

    def has_object_permission(self, request, view, obj):
        
        # Check if user is authenticated
        if not request.user.is_authenticated:
            return False

        # Agents and Admins can do anything
        if request.user.role in ['AGENT', 'ADMIN']:
            return True

        # Requesters can only access their own objects
        # Assuming the model has a 'requester' or 'user' field
        return obj.requester == request.user or obj.user == request.user
