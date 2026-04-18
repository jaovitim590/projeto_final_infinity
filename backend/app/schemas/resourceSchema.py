from apiflask.fields import String, Integer
from apiflask.validators import Length, OneOf
from apiflask import Schema

VALID_CATEGORIES = ["equipment", "vehicle", "security_device"]
VALID_STATUSES   = ["active", "maintenance", "inactive"]

class ResourceCreateSchema(Schema):
    name            = String(required=True, validate=Length(min=1, max=100))
    category        = String(required=True, validate=OneOf(VALID_CATEGORIES))
    serial_number   = String(load_default=None)
    location        = String(load_default=None, validate=Length(max=150))
    notes           = String(load_default=None)
    responsible_id  = Integer(load_default=None)

class ResourceUpdateSchema(Schema):
    name            = String(validate=Length(min=1, max=100))
    category        = String(validate=OneOf(VALID_CATEGORIES))
    status          = String(validate=OneOf(VALID_STATUSES))
    serial_number   = String(validate=Length(max=100))
    location        = String(validate=Length(max=150))
    notes           = String()
    responsible_id  = Integer()

class ResourceStatusSchema(Schema):
    status = String(required=True, validate=OneOf(VALID_STATUSES))

class ResourceResponseSchema(Schema):
    id              = Integer()
    name            = String()
    category        = String()
    status          = String()
    serial_number   = String()
    location        = String()
    responsible_id  = Integer()
    notes           = String()