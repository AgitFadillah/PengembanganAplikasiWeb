from pyramid.httpexceptions import (
    HTTPBadRequest,
    HTTPNotFound,
)
from pyramid.view import view_config

from ..models import Matakuliah

@view_config(route_name='matakuliah_list', renderer='json')
def matakuliah_list(request):
    dbsession = request.dbsession
    matakuliahs = dbsession.query(Matakuliah).order_by(Matakuliah.id.asc()).all()
    return {'matakuliahs': [matakuliah.to_dict() for matakuliah in matakuliahs]}

@view_config(route_name='matakuliah_detail', renderer='json')
def matakuliah_detail(request):
    dbsession = request.dbsession
    matakuliah_id = request.matchdict['id']
    matakuliah = dbsession.query(Matakuliah).filter_by(id=matakuliah_id).first()

    if matakuliah is None:
        return HTTPNotFound(json_body={
            'error': f'Matakuliah dengan ID {matakuliah_id} tidak ditemukan'
        })

    return {'matakuliah': matakuliah.to_dict()}

@view_config(route_name='matakuliah_add', request_method='POST', renderer='json')
def matakuliah_add(request):
    try:
        json_data = request.json_body

        required_fields = ['kode_mk', 'nama_mk', 'sks', 'semester']
        for field in required_fields:
            if field not in json_data or json_data[field] is None or json_data[field] == '':
                return HTTPBadRequest(json_body={
                    'error': f'Field {field} wajib diisi!'
                })

        for field in ['sks', 'semester']:
            value = json_data[field]
            if type(value) is not int or value <= 0:
                return HTTPBadRequest(json_body={
                    'error': f'Field {field} harus berupa integer positif!'
                })

        matakuliah = Matakuliah(
            kode_mk=json_data['kode_mk'],
            nama_mk=json_data['nama_mk'],
            sks=json_data['sks'],
            semester=json_data['semester'],
        )

        dbsession = request.dbsession
        dbsession.add(matakuliah)
        dbsession.flush()

        return {'success': True, 'matakuliah': matakuliah.to_dict()}

    except Exception as error:
        return HTTPBadRequest(json_body={'error': str(error)})

@view_config(route_name='matakuliah_update', request_method='PUT', renderer='json')
def matakuliah_update(request):
    dbsession = request.dbsession
    matakuliah_id = request.matchdict['id']

    matakuliah = dbsession.query(Matakuliah).filter_by(id=matakuliah_id).first()
    if matakuliah is None:
        return HTTPNotFound(json_body={
            'error': f'Matakuliah dengan ID {matakuliah_id} tidak ditemukan'
        })

    try:
        json_data = request.json_body

        for field in ['kode_mk', 'nama_mk', 'sks', 'semester']:
            if field not in json_data:
                continue
            if field in ['sks', 'semester']:
                value = json_data[field]
                if type(value) is not int or value <= 0:
                    return HTTPBadRequest(json_body={
                        'error': f'Field {field} harus berupa integer positif!'
                    })
            if json_data[field] is None or json_data[field] == '':
                return HTTPBadRequest(json_body={
                    'error': f'Field {field} wajib diisi!'
                })
            setattr(matakuliah, field, json_data[field])

        return {'success': True, 'matakuliah': matakuliah.to_dict()}

    except Exception as error:
        return HTTPBadRequest(json_body={'error': str(error)})

@view_config(route_name='matakuliah_delete', request_method='DELETE', renderer='json')
def matakuliah_delete(request):
    dbsession = request.dbsession
    matakuliah_id = request.matchdict['id']

    matakuliah = dbsession.query(Matakuliah).filter_by(id=matakuliah_id).first()
    if matakuliah is None:
        return HTTPNotFound(json_body={
            'error': f'Matakuliah dengan ID {matakuliah_id} tidak ditemukan'
        })

    dbsession.delete(matakuliah)
    return {
        'success': True,
        'message': f'Matakuliah dengan ID {matakuliah_id} berhasil dihapus'
    }
