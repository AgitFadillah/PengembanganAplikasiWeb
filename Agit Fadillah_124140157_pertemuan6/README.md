# Agit Fadillah | 124140157 | Kelas RB

## Deskripsi

REST API CRUD untuk data mahasiswa dan matakuliah menggunakan Pyramid, SQLAlchemy, Alembic, dan PostgreSQL.

## Instalasi dan menjalankan

Buat dan aktifkan virtual environment, lalu pasang proyek:

```bash
python -m venv venv
venv\Scripts\activate.bat
pip install -e ".[testing]"
```

Buat database dan user PostgreSQL:

```sql
CREATE DATABASE pyramid_mahasiswa;
CREATE USER pyramid_user WITH ENCRYPTED PASSWORD 'pyramid_pass';
GRANT ALL PRIVILEGES ON DATABASE pyramid_mahasiswa TO pyramid_user;
\c pyramid_mahasiswa
GRANT ALL ON SCHEMA public TO pyramid_user;
```

Kredensial koneksi di `development.ini` memakai `pyramid_user` dan `pyramid_pass`.

Jalankan migrasi dan masukkan data awal:

```bash
alembic -c development.ini upgrade head
python -m pyramid_mahasiswa.scripts.initialize_db development.ini
```

Jalankan server:

```bash
pserve development.ini --reload
```

## Bukti pengujian

Uji GET daftar dan detail, POST, PUT, serta DELETE langsung dari PowerShell memakai `curl.exe`. Setiap request menghasilkan HTTP 200. Data uji sementara dihapus setelah POST, PUT, dan DELETE.

### Mahasiswa

![Hasil pengujian cURL Mahasiswa di PowerShell](screenshots/terminal-mahasiswa-get.png)

![Hasil pengujian POST, PUT, dan DELETE Mahasiswa di PowerShell](screenshots/terminal-mahasiswa-crud.png)

### Matakuliah

![Hasil pengujian cURL Matakuliah di PowerShell](screenshots/terminal-matakuliah-get.png)

![Hasil pengujian POST, PUT, dan DELETE Matakuliah di PowerShell](screenshots/terminal-matakuliah-crud.png)
