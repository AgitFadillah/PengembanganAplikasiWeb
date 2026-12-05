def test_home(testapp):
    response = testapp.get('/', status=200)

    assert response.json == {'status': 'ok', 'service': 'ProductsAPI'}


def test_notfound(testapp):
    response = testapp.get('/badurl', status=404)

    assert response.status_code == 404
