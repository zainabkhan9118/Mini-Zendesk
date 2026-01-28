from rest_framework import permissions


class TicketPermissions(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # Block edits on solved/closed tickets for requesters
        if request.method in ['PATCH', 'PUT', 'DELETE']:
            # For requesters trying to edit solved/closed tickets
            if request.user.role == 'REQUESTER' and obj.status in ['SOLVED', 'CLOSED']:
                return False
            
            # Block requesters from changing certain fields
            if request.user.role == 'REQUESTER' and request.method in ['PATCH', 'PUT']:
                forbidden_fields = ['status', 'priority', 'assigned_to']
                for field in forbidden_fields:
                    if field in request.data:
                        return False
            
            # Block non-agents from assigning tickets
            if 'assigned_to' in request.data and request.user.role not in ['AGENT', 'ADMIN']:
                return False
        
        return True