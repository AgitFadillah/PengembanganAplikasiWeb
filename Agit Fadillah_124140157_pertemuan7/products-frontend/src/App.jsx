import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductFormPage from './pages/ProductFormPage';
import ProductListPage from './pages/ProductListPage';

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <a className="absolute left-2 top-0 z-10 -translate-y-full rounded bg-slate-900 px-4 py-3 text-white focus:translate-y-2" href="#main-content">
          Lewati ke konten utama
        </a>
        <header className="border-b border-slate-300 bg-white">
          <div className="mx-auto flex min-h-16 w-[min(100%-2rem,65rem)] items-center justify-between gap-5">
            <Link className="rounded-sm font-serif text-2xl font-bold text-slate-900 hover:text-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800" to="/products">
              Produk
            </Link>
            <nav aria-label="Navigasi utama">
              <Link className="inline-flex min-h-11 items-center rounded px-2 font-semibold text-slate-800 underline-offset-4 hover:text-green-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800" to="/products">
                Daftar produk
              </Link>
            </nav>
          </div>
        </header>
        <main id="main-content" tabIndex="-1" className="mx-auto w-[min(100%-2rem,57.5rem)] flex-1 py-8 sm:py-12">
          <Routes>
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<ProductListPage />} />
            <Route path="/products/new" element={<ProductFormPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/products/:id/edit" element={<ProductFormPage />} />
            <Route path="*" element={<Navigate to="/products" replace />} />
          </Routes>
        </main>
        <footer className="border-t border-slate-300 bg-white px-4 py-4 text-center text-sm text-slate-700">
          <p className="m-0">Katalog produk</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
