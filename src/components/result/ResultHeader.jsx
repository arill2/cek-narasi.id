import { useNavigate } from 'react-router-dom';
import Badge from '@/components/ui/Badge';
import useStore from '@/store/useStore';

export default function ResultHeader() {
  const navigate = useNavigate();
  const { claim, result } = useStore();

  return (
    <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 border-b border-white/6 bg-gray-900/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-start justify-between gap-4">
        {/* Back + Claim */}
          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
          <button
            onClick={() => navigate('/')}
            className="flex-shrink-0 mt-0.5 p-2 rounded-lg border border-white/8 text-gray-600 hover:text-white hover:border-white/20 transition-all duration-200"
            aria-label="Kembali ke beranda"
          >
            <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
              <path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <div className="min-w-0">
            <p className="text-gray-600 text-xs mb-1 tracking-wide">Klaim yang diverifikasi:</p>
            <h1 className="text-white text-sm md:text-base font-medium leading-snug line-clamp-2">
              {claim || 'Menunggu input...'}
            </h1>
          </div>
        </div>

        {/* Status badge */}
        {result?.status && (
          <div className="flex-shrink-0">
            <Badge status={result.status} />
          </div>
        )}
      </div>
    </div>
  );
}
