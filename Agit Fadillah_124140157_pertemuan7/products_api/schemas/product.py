from marshmallow import Schema, fields, validate


class ProductSchema(Schema):
    id = fields.Integer(dump_only=True)
    name = fields.String(required=True, validate=validate.Length(min=2, max=100))
    description = fields.String(validate=validate.Length(max=500), allow_none=True)
    price = fields.Float(required=True, validate=validate.Range(min=0.01))
    sku = fields.String(required=True, validate=validate.Length(min=5, max=50))
    is_active = fields.Boolean()
    category_id = fields.Integer(required=True)
    created_at = fields.DateTime(dump_only=True)
    updated_at = fields.DateTime(dump_only=True)


class ProductCreateSchema(ProductSchema):
    pass


class ProductUpdateSchema(Schema):
    name = fields.String(validate=validate.Length(min=2, max=100))
    description = fields.String(validate=validate.Length(max=500), allow_none=True)
    price = fields.Float(validate=validate.Range(min=0.01))
    is_active = fields.Boolean()
    category_id = fields.Integer()
