import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/6 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-16 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-lg bg-teal-400 flex items-center justify-center">
                <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
                  <path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="#1A1A18" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M6 9L8 11L12 7" stroke="#1A1A18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-medium text-white text-sm">
                CekNarasi<span className="text-teal-400">.id</span>
              </span>
            </div>
            <p className="text-gray-600 text-xs leading-relaxed max-w-xs">
              Platform verifikasi berita berbasis AI. Karena narasi yang salah bisa menjadi masalah yang nyata.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-gray-400 text-xs font-medium tracking-widest uppercase mb-4">Navigasi</p>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Beranda' },
                { to: '/result', label: 'Hasil Cek' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-gray-600 text-xs hover:text-teal-400 transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sources */}
          <div>
            <p className="text-gray-400 text-xs font-medium tracking-widest uppercase mb-4">Sumber Referensi</p>
            <p className="text-gray-600 text-xs leading-relaxed">
              Kompas · Detik · Tempo · CNN Indonesia · Antara · Tribunnews · Liputan6 · Republika · JPNN · Katadata
            </p>
          </div>
        </div>

        {/* ── Developer Credit — centered, glow typography ── */}
        <div className="flex flex-col items-center justify-center py-8 border-t border-b border-white/5 mb-6">
          <p className="text-gray-600 text-[10px] font-mono tracking-[0.3em] uppercase mb-3">
            Developed by
          </p>
          <p
            className="text-center font-black uppercase select-none w-full px-4"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(0.85rem, 3.5vw, 1.8rem)',
              letterSpacing: 'clamp(0.04em, 1vw, 0.15em)',
              lineHeight: 1.4,
              color: '#D4FF33',
              textShadow: `
                0 0 10px rgba(212, 255, 51, 0.9),
                0 0 25px rgba(212, 255, 51, 0.6),
                0 0 50px rgba(212, 255, 51, 0.35),
                0 0 100px rgba(212, 255, 51, 0.15)
              `,
              animation: 'devGlow 3s ease-in-out infinite alternate',
              wordBreak: 'break-word',
            }}
          >
            DEV MUH SYAHRIR HAMDANI
          </p>
          <div
            className="mt-3 h-px w-48"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(212,255,51,0.5), transparent)',
            }}
          />
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-xs">
            © {year} CekNarasi.id — Semua hak dilindungi.
          </p>
          <p className="text-gray-700 text-xs flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse-slow" />
            AI-powered fact checking untuk Indonesia
          </p>
        </div>
      </div>

      {/* Keyframe for breathing glow */}
      <style>{`
        @keyframes devGlow {
          0%   { text-shadow: 0 0 8px rgba(212,255,51,0.8), 0 0 20px rgba(212,255,51,0.5), 0 0 45px rgba(212,255,51,0.3); }
          100% { text-shadow: 0 0 16px rgba(212,255,51,1),   0 0 40px rgba(212,255,51,0.8), 0 0 80px rgba(212,255,51,0.5), 0 0 140px rgba(212,255,51,0.2); }
        }
      `}</style>
    </footer>
  );
}
