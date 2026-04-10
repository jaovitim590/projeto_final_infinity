from apiflask import Schema
from apiflask.fields import String, Email
from apiflask.validators import Length

class RegisterSchema(Schema):
    username = String(required=True, validate=Length(min=3, max=50))
    email = Email(required=True)
    password = String(required=True, validate=Length(min=6))


class LoginSchema(Schema):
    email = Email(required=True)
    password = String(required=True)


class UserResponseSchema(Schema):
    id = String()
    username = String()
    email = Email()
    created_at = String()