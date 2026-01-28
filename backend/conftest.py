import pytest
from rest_framework.test import APIClient


@pytest.fixture
def api_client():
    """
    This creates the 'api_client' fixture your tests are asking for.
    It allows you to simulate API requests in your tests.
    """
    return APIClient()