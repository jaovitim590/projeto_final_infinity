from datetime import datetime, timezone
from enum import Enum
from app.extensions import db


class ResourceCategory(Enum):
    EQUIPMENT = "equipment"
    VEHICLE = "vehicle"
    SECURITY_DEVICE = "security_device"


class ResourceStatus(Enum):
    ACTIVE = "active"
    MAINTENANCE = "maintenance"
    INACTIVE = "inactive"


class Resource(db.Model):
    __tablename__ = "resources"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    category = db.Column(
    db.Enum(ResourceCategory, values_callable=lambda x: [e.value for e in x]),
    nullable=False,
)
    status = db.Column(
        db.Enum(ResourceStatus, values_callable=lambda x: [e.value for e in x]),
        nullable=False,
        default=ResourceStatus.ACTIVE,
        server_default=ResourceStatus.ACTIVE.value
    )
    serial_number = db.Column(db.String(100), unique=True, nullable=True)
    location = db.Column(db.String(150), nullable=True)
    notes = db.Column(db.Text, nullable=True)

    responsible_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=True)
    responsible = db.relationship("User", backref="resources")

    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = db.Column(db.DateTime, onupdate=lambda: datetime.now(timezone.utc))

    def __init__(self, name, category, responsible_id=None, serial_number=None, location=None, notes=None):
        self.name = name
        self.category = category
        self.responsible_id = responsible_id
        self.serial_number = serial_number
        self.location = location
        self.notes = notes
        self.created_at= self.created_at

    def activate(self):
        self.status = ResourceStatus.ACTIVE

    def deactivate(self):
        self.status = ResourceStatus.INACTIVE

    def send_to_maintenance(self):
        self.status = ResourceStatus.MAINTENANCE

    @property
    def is_available(self):
        return self.status == ResourceStatus.ACTIVE

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "category": self.category.value,
            "status": self.status.value,
            "serial_number": self.serial_number,
            "location": self.location,
            "notes": self.notes,
            "responsible_id": self.responsible_id,
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }

    def __repr__(self):
        return f"<Resource {self.name} [{self.category.value}] — {self.status.value}>"