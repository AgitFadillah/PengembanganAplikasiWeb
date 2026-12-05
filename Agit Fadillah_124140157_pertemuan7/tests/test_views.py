from products_api.models.category import Category
from products_api.models.product import Product


def test_get_products(testapp, dbsession):
    category = Category(name='Elektronik')
    dbsession.add(category)
    dbsession.flush()
    dbsession.add(Product(
        name='Laptop Uji',
        price=10.99,
        sku='TEST123',
        category=category,
    ))
    dbsession.flush()

    response = testapp.get('/api/v1/products', status=200)

    assert response.json[0]['name'] == 'Laptop Uji'
    assert response.json[0]['category_id'] == category.id


def test_create_product_and_read_detail(testapp, dbsession):
    category = Category(name='Aksesori')
    dbsession.add(category)
    dbsession.flush()

    response = testapp.post_json('/api/v1/products', {
        'name': 'Mouse Uji',
        'price': 10.99,
        'sku': 'MOUSE123',
        'category_id': category.id,
    }, status=201)

    product_id = response.json['id']
    detail = testapp.get(f'/api/v1/products/{product_id}', status=200)

    assert detail.json['name'] == 'Mouse Uji'
    assert detail.json['category_id'] == category.id
