from app.models.resource import Resource, ResourceCategory, ResourceStatus
from app.repositories.resourceRepository import ResourceRepository
from app.errors import ValidationError, NotFoundError, ConflictError

class ResourceService:

    @staticmethod
    def create(name, category, responsible_id=None, serial_number=None, location=None, notes=None):
        name = name.strip()

        if serial_number and ResourceRepository.find_by_serial_number(serial_number):
            raise ConflictError("Número de série já cadastrado")

        if not name:
            raise ValidationError("Nome do recurso é obrigatório")

        try:
            category = ResourceCategory(category)
        except ValueError:
            raise ValidationError(f"Categoria inválida: {category}")

        resource = Resource(
            name=name,
            category=category,
            responsible_id=responsible_id,
            serial_number=serial_number,
            location=location,
            notes=notes,
        )

        return ResourceRepository.save(resource)

    @staticmethod
    def get_by_id(resource_id):
        resource = ResourceRepository.find_by_id(resource_id)

        if not resource:
            raise NotFoundError("Recurso não encontrado")

        return resource

    @staticmethod
    def get_all(category=None, status=None, responsible_id=None):
        if category:
            try:
                category = ResourceCategory(category)
            except ValueError:
                raise ValidationError(f"Categoria inválida: {category}")
            return ResourceRepository.find_by_category(category)

        if status:
            try:
                status = ResourceStatus(status)
            except ValueError:
                raise ValidationError(f"Status inválido: {status}")
            return ResourceRepository.find_by_status(status)

        if responsible_id:
            return ResourceRepository.find_by_responsible(responsible_id)

        return ResourceRepository.find_all()

    @staticmethod
    def update(resource_id, data: dict):
        resource = ResourceRepository.find_by_id(resource_id)

        if not resource:
            raise NotFoundError("Recurso não encontrado")

        if "name" in data:
            name = data["name"].strip()
            if not name:
                raise ValidationError("Nome do recurso é obrigatório")
            resource.name = name

        if "category" in data:
            try:
                resource.category = ResourceCategory(data["category"])
            except ValueError:
                raise ValidationError(f"Categoria inválida: {data['category']}")

        if "status" in data:
            try:
                resource.status = ResourceStatus(data["status"])
            except ValueError:
                raise ValidationError(f"Status inválido: {data['status']}")

        if "location" in data:
            resource.location = data["location"]

        if "notes" in data:
            resource.notes = data["notes"]

        if "responsible_id" in data:
            resource.responsible_id = data["responsible_id"]

        return ResourceRepository.update(resource)

    @staticmethod
    def delete(resource_id):
        deleted = ResourceRepository.delete(resource_id)

        if not deleted:
            raise NotFoundError("Recurso não encontrado")

        return True

    @staticmethod
    def change_status(resource_id, new_status):
        resource = ResourceService.get_by_id(resource_id)

        match new_status:
            case "active":
                resource.activate()
            case "inactive":
                resource.deactivate()
            case "maintenance":
                resource.send_to_maintenance()
            case _:
                raise ValidationError(f"Status inválido: {new_status}")

        return ResourceRepository.update(resource)
