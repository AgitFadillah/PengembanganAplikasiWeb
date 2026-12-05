# ProductsAPI

## Identitas

Nama: Agit Fadillah
NIM: 124140157

## Deskripsi

API mengelola produk dan kategori. Satu kategori memiliki beberapa produk. Model `Product` menyimpan `category_id` sebagai foreign key dan relationship ke `Category`.

## Persiapan backend

Gunakan Python 3.10 sampai 3.13 sesuai modul. Jalankan PowerShell dari folder proyek:

```powershell
py -3 -m venv venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\venv\Scripts\Activate.ps1
pip install -e ".[testing]"
```

## Konfigurasi database

Buat file `.env` di folder proyek. Isinya:

```ini
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=products_api_db
APP_SECRET=supersecretkey
DEBUG=true
```

Buat database PostgreSQL:

```text
psql -U postgres -h localhost
CREATE DATABASE products_api_db;
\q
```

Terapkan migrasi awal Alembic dan masukkan data contoh:

```powershell
alembic -c development.ini upgrade head
python -m products_api.scripts.initialize_db
```

Jalankan backend:

```powershell
pserve development.ini
```

Pengujian memakai `testing.ini` dan SQLite:

```powershell
pytest tests/test_products.py
```

## Bonus frontend React

Backend harus berjalan dulu. Buka PowerShell lain:

```powershell
cd products-frontend
npm ci
npm run dev
```

Frontend diakses di `http://localhost:5173`, API backend di `http://localhost:6543/api/v1`.

