from app.models.resource import Resource, ResourceCategory, ResourceStatus
from app.extensions import db

class ResourceRepository:

    @staticmethod
    def find_by_id(resource_id: int) -> Resource | None:
        return db.session.get(Resource, resource_id)

    @staticmethod
    def find_by_serial_number(serial_number: str) -> Resource | None:
        return Resource.query.filter_by(serial_number=serial_number).first()

    @staticmethod
    def find_all() -> list[Resource]:
        return Resource.query.all()

    @staticmethod
    def find_by_category(category: ResourceCategory) -> list[Resource]:
        return Resource.query.filter_by(category=category).all()

    @staticmethod
    def find_by_status(status: ResourceStatus) -> list[Resource]:
        return Resource.query.filter_by(status=status).all()

    @staticmethod
    def find_by_responsible(responsible_id: int) -> list[Resource]:
        return Resource.query.filter_by(responsible_id=responsible_id).all()

    @staticmethod
    def save(resource: Resource) -> Resource:
        db.session.add(resource)
        db.session.commit()
        return resource

    @staticmethod
    def update(resource: Resource) -> Resource:
        db.session.commit()
        return resource

    @staticmethod
    def delete(resource_id: int) -> bool:
        resource = db.session.get(Resource, resource_id)

        if not resource:
            return False

        db.session.delete(resource)
        db.session.commit()
        return True