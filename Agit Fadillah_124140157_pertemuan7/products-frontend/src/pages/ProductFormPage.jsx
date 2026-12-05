import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { productApi } from '../api/productApi';

function ProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    sku: '',
    category_id: '',
    is_active: true,
  });
  const [categories, setCategories] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadFormData() {
      setLoading(true);

      try {
        const categoryData = await productApi.getCategories();
        if (isMounted) {
          setCategories(categoryData);
        }

        if (isEditMode) {
          const product = await productApi.getById(id);
          if (isMounted) {
            setFormData({
              name: product.name || '',
              description: product.description || '',
              price: String(product.price ?? ''),
              sku: product.sku || '',
              category_id: String(product.category_id ?? ''),
              is_active: product.is_active,
            });
          }
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadFormData();

    return () => {
      isMounted = false;
    };
  }, [id, isEditMode]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setFieldErrors((currentErrors) => ({ ...currentErrors, [name]: '' }));
  }

  function validate() {
    const errors = {};
    const price = Number(formData.price);

    if (!formData.name.trim()) {
      errors.name = 'Nama produk wajib diisi.';
    } else if (formData.name.trim().length < 2 || formData.name.length > 100) {
      errors.name = 'Nama produk harus berisi 2 sampai 100 karakter.';
    }

    if (!formData.price || !Number.isFinite(price) || price <= 0) {
      errors.price = 'Harga harus berupa angka lebih besar dari nol.';
    }

    if (!isEditMode && formData.sku.trim().length < 5) {
      errors.sku = 'SKU wajib diisi dengan minimal 5 karakter.';
    } else if (!isEditMode && formData.sku.length > 50) {
      errors.sku = 'SKU maksimal 50 karakter.';
    }

    if (formData.description.length > 500) {
      errors.description = 'Deskripsi maksimal 500 karakter.';
    }

    if (!formData.category_id) {
      errors.category_id = 'Pilih kategori produk.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    const productData = {
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      price: Number(formData.price),
      category_id: Number(formData.category_id),
      is_active: formData.is_active,
    };

    try {
      if (isEditMode) {
        await productApi.update(id, productData);
      } else {
        await productApi.create({
          ...productData,
          sku: formData.sku.trim(),
        });
      }
      navigate('/products');
    } catch (requestError) {
      setError(requestError.message);
      setFieldErrors(requestError.fieldErrors || {});
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = 'min-h-11 w-full rounded-md border border-slate-500 bg-white px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800';
  const labelClass = 'text-sm font-semibold text-slate-900';
  const errorClass = 'text-sm text-red-900';

  return (
    <section className="mx-auto max-w-2xl">
      <Link
        className="mb-6 inline-flex min-h-11 items-center rounded font-semibold text-green-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
        to="/products"
      >
        Kembali ke daftar produk
      </Link>

      <div className="mb-6">
        <p className="mb-2 text-sm font-semibold text-green-800">{isEditMode ? 'Perbarui katalog' : 'Katalog'}</p>
        <h1 className="mb-2 font-serif text-4xl font-semibold leading-tight text-slate-900">
          {isEditMode ? 'Ubah produk' : 'Tambah produk'}
        </h1>
        <p className="text-slate-700">
          {isEditMode ? 'Sunting informasi produk.' : 'Isi informasi untuk menyimpan produk ke katalog.'}
        </p>
      </div>

      {loading && (
        <p className="rounded-md border border-slate-300 bg-white p-4 text-slate-700" role="status">
          Memuat data formulir...
        </p>
      )}

      {!loading && error && categories.length === 0 && (
        <div className="grid justify-items-start gap-3 rounded-xl border border-slate-300 bg-white p-6 sm:p-8">
          <h2 className="m-0 text-xl font-semibold text-slate-900">Data formulir gagal dimuat</h2>
          <p className="text-red-900">{error}</p>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-500 bg-white px-4 font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
            to="/products"
          >
            Kembali ke daftar produk
          </Link>
        </div>
      )}

      {!loading && categories.length > 0 && (
        <form className="grid gap-5 rounded-xl border border-slate-300 bg-white p-6 sm:p-8" onSubmit={handleSubmit} noValidate>
          {error && (
            <p className="rounded-md border border-red-800 bg-red-50 p-3 text-red-900" role="alert">
              Produk belum tersimpan. {error}
            </p>
          )}

          <div className="grid gap-2">
            <label className={labelClass} htmlFor="name">Nama produk</label>
            <input
              className={inputClass}
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              maxLength="100"
              required
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'name-error' : undefined}
            />
            {fieldErrors.name && <p className={errorClass} id="name-error">{fieldErrors.name}</p>}
          </div>

          <div className="grid gap-2">
            <label className={labelClass} htmlFor="description">Deskripsi</label>
            <textarea
              className={`${inputClass} min-h-28 resize-y`}
              id="description"
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              maxLength="500"
              aria-invalid={Boolean(fieldErrors.description)}
              aria-describedby={fieldErrors.description ? 'description-error' : undefined}
            />
            {fieldErrors.description && <p className={errorClass} id="description-error">{fieldErrors.description}</p>}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="grid content-start gap-2">
              <label className={labelClass} htmlFor="price">Harga</label>
              <input
                className={inputClass}
                id="price"
                name="price"
                type="number"
                min="0.01"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                required
                aria-invalid={Boolean(fieldErrors.price)}
                aria-describedby={fieldErrors.price ? 'price-error' : undefined}
              />
              {fieldErrors.price && <p className={errorClass} id="price-error">{fieldErrors.price}</p>}
            </div>

            <div className="grid content-start gap-2">
              <label className={labelClass} htmlFor="category_id">Kategori</label>
              <select
                className={inputClass}
                id="category_id"
                name="category_id"
                value={formData.category_id}
                onChange={handleChange}
                required
                aria-invalid={Boolean(fieldErrors.category_id)}
                aria-describedby={fieldErrors.category_id ? 'category-error' : undefined}
              >
                <option value="" disabled>Pilih kategori</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
              {fieldErrors.category_id && <p className={errorClass} id="category-error">{fieldErrors.category_id}</p>}
            </div>
          </div>

          {!isEditMode && (
            <div className="grid gap-2">
              <label className={labelClass} htmlFor="sku">SKU</label>
              <input
                className={inputClass}
                id="sku"
                name="sku"
                type="text"
                value={formData.sku}
                onChange={handleChange}
                minLength="5"
                maxLength="50"
                required
                aria-invalid={Boolean(fieldErrors.sku)}
                aria-describedby={fieldErrors.sku ? 'sku-error' : undefined}
              />
              {fieldErrors.sku && <p className={errorClass} id="sku-error">{fieldErrors.sku}</p>}
            </div>
          )}

          {isEditMode && (
            <div className="grid gap-2">
              <span className={labelClass}>SKU</span>
              <p className="m-0 text-slate-700">{formData.sku}</p>
              <p className="m-0 text-sm text-slate-700">SKU tidak dapat diubah.</p>
            </div>
          )}

          <label className="flex min-h-11 w-fit items-center gap-3 font-semibold text-slate-900" htmlFor="is_active">
            <input
              className="h-5 w-5 accent-green-800"
              id="is_active"
              name="is_active"
              type="checkbox"
              checked={formData.is_active}
              onChange={handleChange}
            />
            Produk aktif
          </label>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-green-800 px-4 py-2 font-semibold text-white hover:bg-green-900 active:bg-green-950 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
              type="submit"
              disabled={submitting}
            >
              {submitting ? 'Menyimpan...' : 'Simpan produk'}
            </button>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-500 bg-white px-4 py-2 font-semibold text-slate-900 hover:bg-slate-100 active:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
              to="/products"
            >
              Batal
            </Link>
          </div>
        </form>
      )}

      {!loading && categories.length === 0 && !error && (
        <div className="grid justify-items-start gap-3 rounded-xl border border-slate-300 bg-white p-6 sm:p-8">
          <h2 className="m-0 text-xl font-semibold text-slate-900">Kategori belum tersedia</h2>
          <p className="text-slate-700">Tambahkan kategori melalui API sebelum menyimpan produk.</p>
        </div>
      )}
    </section>
  );
}

export default ProductFormPage;
