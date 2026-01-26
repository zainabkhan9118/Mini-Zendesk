from rest_framework import serializers
from .models import Comment

class CommentSerializer(serializers.ModelSerializer):
    author_name = serializers.ReadOnlyField(source='author.username')

    class Meta:
        model = Comment
        fields = [
            'id', 
            'ticket', 
            'author', 
            'author_name', 
            'body', 
            'is_internal', 
            'created_at'
        ]
        # We make author read-only so it's automatically set in the view
        read_only_fields = ['author', 'created_at']

    def validate(self, data):
        """
        Security check: Only Agents/Admins can mark a comment as internal.
        """
        request = self.context.get('request')
        if data.get('is_internal') and request.user.role == 'REQUESTER':
            raise serializers.ValidationError(
                {"is_internal": "Requesters cannot create internal notes."}
            )
        return data