import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { productApi } from '../api/productApi';

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadProduct() {
      setLoading(true);
      setError('');

      try {
        const productData = await productApi.getById(id);
        if (!isMounted) {
          return;
        }
        setProduct(productData);

        try {
          const categories = await productApi.getCategories();
          const category = categories.find((item) => item.id === productData.category_id);
          if (isMounted) {
            setCategoryName(category ? category.name : `Kategori #${productData.category_id}`);
          }
        } catch {
          if (isMounted) {
            setCategoryName(`Kategori #${productData.category_id}`);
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

    loadProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  async function handleDelete() {
    if (!window.confirm(`Hapus produk "${product.name}"?`)) {
      return;
    }

    setDeleting(true);
    setError('');

    try {
      await productApi.delete(product.id);
      navigate('/products');
    } catch (requestError) {
      setError(requestError.message);
      setDeleting(false);
    }
  }

  return (
    <section>
      <Link
        className="mb-6 inline-flex min-h-11 items-center rounded font-semibold text-green-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
        to="/products"
      >
        Kembali ke daftar produk
      </Link>

      {loading && (
        <p className="rounded-md border border-slate-300 bg-white p-4 text-slate-700" role="status">
          Memuat detail produk...
        </p>
      )}

      {!loading && error && !product && (
        <div className="grid justify-items-start gap-3 rounded-xl border border-slate-300 bg-white p-6 sm:p-8">
          <h1 className="m-0 font-serif text-3xl font-semibold text-slate-900">Detail produk tidak tersedia</h1>
          <p className="text-red-900">{error}</p>
        </div>
      )}

      {!loading && product && (
        <article className="rounded-xl border border-slate-300 bg-white p-6 sm:p-8">
          <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row">
            <div>
              <p className="mb-2 text-sm font-semibold text-green-800">Detail produk</p>
              <h1 className="m-0 break-words font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
                {product.name}
              </h1>
            </div>
            <span className={product.is_active
              ? 'rounded bg-green-100 px-2 py-1 text-sm font-semibold text-green-900'
              : 'rounded bg-slate-200 px-2 py-1 text-sm font-semibold text-slate-800'}>
              {product.is_active ? 'Aktif' : 'Tidak aktif'}
            </span>
          </div>

          {error && (
            <p className="mb-5 rounded-md border border-red-800 bg-red-50 p-3 text-red-900" role="alert">
              Produk belum terhapus. {error}
            </p>
          )}

          <p className="mb-7 break-words leading-7 text-slate-700">
            {product.description || 'Tidak ada deskripsi.'}
          </p>

          <dl className="grid grid-cols-1 gap-5 border-y border-slate-200 py-6 sm:grid-cols-2">
            <div>
              <dt className="mb-1 text-sm text-slate-700">Harga</dt>
              <dd className="m-0 font-semibold text-slate-900">
                {new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                  maximumFractionDigits: 2,
                }).format(Number(product.price))}
              </dd>
            </div>
            <div>
              <dt className="mb-1 text-sm text-slate-700">SKU</dt>
              <dd className="m-0 break-words font-semibold text-slate-900">{product.sku}</dd>
            </div>
            <div>
              <dt className="mb-1 text-sm text-slate-700">Kategori</dt>
              <dd className="m-0 font-semibold text-slate-900">
                {categoryName || `Kategori #${product.category_id}`}
              </dd>
            </div>
            <div>
              <dt className="mb-1 text-sm text-slate-700">Dibuat</dt>
              <dd className="m-0 font-semibold text-slate-900">
                {product.created_at ? new Date(product.created_at).toLocaleString('id-ID') : 'Tidak tersedia'}
              </dd>
            </div>
            <div>
              <dt className="mb-1 text-sm text-slate-700">Diperbarui</dt>
              <dd className="m-0 font-semibold text-slate-900">
                {product.updated_at ? new Date(product.updated_at).toLocaleString('id-ID') : 'Tidak tersedia'}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-500 bg-white px-4 font-semibold text-slate-900 hover:bg-slate-100 active:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
              to={`/products/${product.id}/edit`}
            >
              Ubah produk
            </Link>
            <button
              className="min-h-11 rounded-md border border-red-800 bg-white px-4 font-semibold text-red-800 hover:bg-red-50 active:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
              type="button"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? 'Menghapus...' : 'Hapus produk'}
            </button>
          </div>
        </article>
      )}
    </section>
  );
}

export default ProductDetailPage;
