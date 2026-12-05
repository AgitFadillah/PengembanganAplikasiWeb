import { Link } from 'react-router-dom';

function ProductItem({ product, categoryName, onDelete, deleting }) {
  return (
    <article className="flex min-w-0 flex-col gap-4 border-b border-slate-200 p-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="m-0 text-lg font-semibold text-slate-900">
            <Link
              className="rounded-sm text-slate-900 underline decoration-transparent underline-offset-4 hover:text-green-800 hover:decoration-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
              to={`/products/${product.id}`}
            >
              {product.name}
            </Link>
          </h2>
          <span className={product.is_active
            ? 'rounded bg-green-100 px-2 py-1 text-xs font-semibold text-green-900'
            : 'rounded bg-slate-200 px-2 py-1 text-xs font-semibold text-slate-800'}>
            {product.is_active ? 'Aktif' : 'Tidak aktif'}
          </span>
        </div>
        <p className="mt-2 break-words text-sm leading-6 text-slate-700">
          {product.description || 'Tidak ada deskripsi.'}
        </p>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-700">
          <span>SKU: {product.sku}</span>
          <span>{categoryName}</span>
        </div>
      </div>

      <div className="flex flex-col items-start gap-2 sm:shrink-0 sm:items-end">
        <p className="m-0 text-lg font-semibold text-slate-900">
          {new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 2,
          }).format(Number(product.price))}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            className="inline-flex min-h-11 items-center rounded px-3 font-semibold text-green-800 underline-offset-4 hover:bg-green-50 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
            to={`/products/${product.id}/edit`}
          >
            Ubah
          </Link>
          <button
            className="min-h-11 rounded border border-red-800 bg-white px-3 font-semibold text-red-800 hover:bg-red-50 active:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
            type="button"
            onClick={() => onDelete(product)}
            disabled={deleting}
          >
            {deleting ? 'Menghapus...' : 'Hapus'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductItem;
