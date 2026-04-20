from functools import wraps
from flask_jwt_extended import get_jwt_identity
from app.models.user import User, UserRole
from app.errors import ForbiddenError

PRIVILEGED_ROLES = {UserRole.MANAGER, UserRole.SECURITY_ADMIN}

def roles_required(*roles):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            user_id = get_jwt_identity()
            user = User.query.get(user_id)

            if not user or user.role not in roles:
                raise ForbiddenError("Acesso negado: permissão insuficiente")

            return fn(*args, **kwargs)
        return wrapper
    return decorator
