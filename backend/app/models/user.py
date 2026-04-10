from datetime import datetime, timezone
from app.extensions import db
from enum import Enum

class UserRole(Enum):
    EMPLOYED = "employed"
    MANAGER = "manager"
    SECURITY_ADMIN = "security_admin"

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    role = db.Column(
    db.Enum(UserRole, values_callable=lambda x: [e.value for e in x]),
    nullable=False,
    default=UserRole.EMPLOYED,
    server_default=UserRole.EMPLOYED.value
)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    username = db.Column(db.String(50), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)

    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = db.Column(db.DateTime, onupdate=lambda: datetime.now(timezone.utc))

    def set_password(self, password, bcrypt):
        self.password_hash = bcrypt.generate_password_hash(password).decode("utf-8")

    def check_password(self, password, bcrypt):
        return bcrypt.check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            "id": self.id,
            "username": self.username,
            "email": self.email,
            "role": self.role.value,
            "created_at": self.created_at
        }
    def __init__(self, username, email, role=UserRole.EMPLOYED): 
        self.username = username
        self.email = email
        self.role = role

    @property
    def is_gerente(self):
        return self.role == UserRole.MANAGER

    @property
    def is_admin_seguranca(self):
        return self.role == UserRole.SECURITY_ADMIN