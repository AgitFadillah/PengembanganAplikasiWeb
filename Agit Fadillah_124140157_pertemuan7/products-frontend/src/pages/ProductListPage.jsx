import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../api/productApi';
import ProductList from '../components/product/ProductList';

function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      setLoading(true);
      setError('');

      try {
        const [productData, categoryData] = await Promise.all([
          productApi.getAll(),
          productApi.getCategories(),
        ]);

        if (isMounted) {
          setProducts(productData);
          setCategories(categoryData);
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

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, [reload]);

  async function handleDelete(product) {
    const confirmed = window.confirm(`Hapus produk "${product.name}"?`);

    if (!confirmed) {
      return;
    }

    setDeletingId(product.id);
    setActionError('');

    try {
      await productApi.delete(product.id);
      setProducts((currentProducts) =>
        currentProducts.filter((item) => item.id !== product.id),
      );
    } catch (requestError) {
      setActionError(requestError.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section>
      <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-semibold text-green-800">Katalog</p>
          <h1 className="mb-2 font-serif text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
            Daftar produk
          </h1>
          <p className="text-base leading-6 text-slate-700">
            Lihat dan kelola produk yang tersimpan.
          </p>
        </div>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-green-800 px-4 py-2 font-semibold text-white hover:bg-green-900 active:bg-green-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
          to="/products/new"
        >
          Tambah produk
        </Link>
      </div>

      {actionError && (
        <p className="mb-4 rounded-md border border-red-800 bg-red-50 p-3 text-red-900" role="alert">
          Produk belum terhapus. {actionError}
        </p>
      )}

      {loading && (
        <p className="rounded-md border border-slate-300 bg-white p-4 text-slate-700" role="status">
          Memuat daftar produk...
        </p>
      )}

      {!loading && error && (
        <div className="grid justify-items-start gap-3 rounded-xl border border-slate-300 bg-white p-6 sm:p-8">
          <h2 className="m-0 text-xl font-semibold text-slate-900">Daftar produk gagal dimuat</h2>
          <p className="text-red-900">{error}</p>
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-500 bg-white px-4 font-semibold text-slate-900 hover:bg-slate-100 active:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
            type="button"
            onClick={() => setReload((currentReload) => currentReload + 1)}
          >
            Coba lagi
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="grid justify-items-start gap-3 rounded-xl border border-slate-300 bg-white p-6 sm:p-8">
          <h2 className="m-0 text-xl font-semibold text-slate-900">Belum ada produk</h2>
          <p className="text-slate-700">Tambahkan produk untuk mulai mengisi katalog.</p>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-green-800 px-4 py-2 font-semibold text-white hover:bg-green-900 active:bg-green-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
            to="/products/new"
          >
            Tambah produk
          </Link>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <ProductList
          products={products}
          categories={categories}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}

export default ProductListPage;
