from sqlalchemy import Column, String, Text, Boolean
from .base import BaseModel


class Category(BaseModel):
    __tablename__ = 'categories'

    name = Column(String(100), unique=True, nullable=False)
    description = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True)

    def __repr__(self):
        return f"<Category(name='{self.name}')>"
