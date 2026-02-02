"""API routes."""

from .tasks import tasks_bp
from .users import users_bp
from .auth import auth_bp

__all__ = ['tasks_bp', 'users_bp', 'auth_bp']
