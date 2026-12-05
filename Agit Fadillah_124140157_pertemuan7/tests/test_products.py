from products_api.models.category import Category
from products_api.models.product import Product


def test_product_model(dbsession):
    category = Category(name='Elektronik')
    product = Product(
        name='Laptop Uji',
        price=10.99,
        sku='TEST123',
        category=category,
    )
    dbsession.add(product)
    dbsession.flush()

    assert product.id is not None
    assert product.created_at is not None
    assert product.is_active is True
    assert product.category.name == 'Elektronik'
