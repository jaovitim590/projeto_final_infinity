from apiflask import APIBlueprint
from flask_jwt_extended import create_access_token

from app.services.userService import UserService
from app.schemas.userSchema import RegisterSchema, LoginSchema, UserResponseSchema
from flask_jwt_extended import jwt_required, get_jwt_identity

bp = APIBlueprint("users", __name__, url_prefix="/users")


@bp.post("/register")
@bp.input(RegisterSchema, arg_name="data")
@bp.output(UserResponseSchema)
def register(data):
    user = UserService.register(
        username=data["username"],
        email=data["email"],
        password=data["password"]
    )
    return user.to_dict()


@bp.post("/login")
@bp.input(LoginSchema,arg_name="data")
def login(data):
    user = UserService.login(
        email=data["email"],
        password=data["password"]
    )

    token = create_access_token(identity=str(user.id))

    return {
        "access_token": token
    }
@bp.get("/me")
@jwt_required()
@bp.doc(security="BearerAuth")
def me():
    user_id = get_jwt_identity()
    user = UserService.get_by_id(int(user_id))
    return {"id": user_id, "role": user.role.value, "username": user.username}