"""
ASGI config for crud_RestauranteAIAR project.
"""

import os
from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'crud_RestauranteAIAR.settings')
application = get_asgi_application()
