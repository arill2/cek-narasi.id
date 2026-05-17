import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-teal-400 text-8xl font-serif italic mb-4 opacity-80">404</div>
          <h1 className="text-white text-2xl font-serif italic mb-4">Halaman Tidak Ditemukan</h1>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Halaman yang Anda cari tidak ada atau telah dipindahkan.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-widest bg-teal-400 text-gray-900 hover:bg-white transition-all"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
