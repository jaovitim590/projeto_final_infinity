from flask import request
from apiflask import APIBlueprint
from flask_jwt_extended import jwt_required

from app.services.resourceService import ResourceService
from app.decorators import roles_required
from app.models.user import UserRole
from app.schemas.resourceSchema import (
    ResourceCreateSchema,
    ResourceUpdateSchema,
    ResourceStatusSchema,
    ResourceResponseSchema,
)

bp = APIBlueprint("resources", __name__, url_prefix="/resources")


@bp.post("/")
@jwt_required()
@bp.doc(security="BearerAuth")
@roles_required(UserRole.MANAGER, UserRole.SECURITY_ADMIN)
@bp.input(ResourceCreateSchema, arg_name="data")
@bp.output(ResourceResponseSchema, status_code=201)
def create(data):
    resource = ResourceService.create(**data)
    return resource.to_dict()


@bp.get("/")
@jwt_required()
@bp.doc(security="BearerAuth")
def get_all():
    category       = request.args.get("category")
    status         = request.args.get("status")
    responsible_id = request.args.get("responsible_id", type=int)

    resources = ResourceService.get_all(
        category=category,
        status=status,
        responsible_id=responsible_id,
    )
    return [r.to_dict() for r in resources]


@bp.get("/<int:resource_id>")
@jwt_required()
@bp.doc(security="BearerAuth")
@bp.output(ResourceResponseSchema)
def get_one(resource_id):
    resource = ResourceService.get_by_id(resource_id)
    return resource.to_dict()


@bp.patch("/<int:resource_id>")
@jwt_required()
@bp.doc(security="BearerAuth")
@roles_required(UserRole.MANAGER, UserRole.SECURITY_ADMIN)
@bp.input(ResourceUpdateSchema, arg_name="data")
@bp.output(ResourceResponseSchema)
def update(resource_id, data):
    resource = ResourceService.update(resource_id, data)
    return resource.to_dict()


@bp.patch("/<int:resource_id>/status")
@jwt_required()
@bp.doc(security="BearerAuth")
@roles_required(UserRole.MANAGER, UserRole.SECURITY_ADMIN)
@bp.input(ResourceStatusSchema, arg_name="data")
@bp.output(ResourceResponseSchema)
def change_status(resource_id, data):
    resource = ResourceService.change_status(resource_id, data["status"])
    return resource.to_dict()


@bp.delete("/<int:resource_id>")
@jwt_required()
@bp.doc(security="BearerAuth")
@roles_required(UserRole.MANAGER, UserRole.SECURITY_ADMIN)
def delete(resource_id):
    ResourceService.delete(resource_id)
    return {"message": "Recurso removido com sucesso"}
