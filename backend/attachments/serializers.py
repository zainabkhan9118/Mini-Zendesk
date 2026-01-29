from rest_framework import serializers
from .models import Attachment


class AttachmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Attachment
        fields = ['id', 'ticket', 'file', 'uploaded_by', 'created_at']
        # The author is set automatically in the view, so it's read-only
        read_only_fields = ['uploaded_by', 'created_at']

    def validate_file(self, value):
        # 5MB limit (5 * 1024 * 1024)
        limit = 5 * 1024 * 1024
        if value.size > limit:
            raise serializers.ValidationError("File size cannot exceed 5MB.")
        return value