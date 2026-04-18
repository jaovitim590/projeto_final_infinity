from flask import request
from apiflask import APIBlueprint
from flask_jwt_extended import jwt_required

from app.decorators import roles_required
from app.models.user import User, UserRole
from app.repositories.userRepository import UserRepository

bp = APIBlueprint("admin", __name__, url_prefix="/admin")


@bp.get("/users")
@jwt_required()
@bp.doc(security="BearerAuth")
@roles_required(UserRole.MANAGER, UserRole.SECURITY_ADMIN)
def get_all_users():
    users = User.query.all()
    return [u.to_dict() for u in users]


@bp.patch("/users/<int:user_id>/role")
@jwt_required()
@bp.doc(security="BearerAuth")
@roles_required(UserRole.MANAGER, UserRole.SECURITY_ADMIN)
def change_user_role(user_id):
    data = request.get_json()
    role_value = data.get("role")

    valid_roles = [r.value for r in UserRole]
    if role_value not in valid_roles:
        return {"error": f"Role inválida. Valores aceitos: {valid_roles}"}, 400

    user = UserRepository.find_by_id(user_id)
    if not user:
        return {"error": "Usuário não encontrado"}, 404

    user.role = UserRole(role_value)
    UserRepository.update(user)
    return user.to_dict()


@bp.delete("/users/<int:user_id>")
@jwt_required()
@bp.doc(security="BearerAuth")
@roles_required(UserRole.MANAGER, UserRole.SECURITY_ADMIN)
def delete_user(user_id):
    deleted = UserRepository.delete(user_id)
    if not deleted:
        return {"error": "Usuário não encontrado"}, 404

    return {"message": "Usuário removido com sucesso"}