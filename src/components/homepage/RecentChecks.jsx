import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from '@/lib/gsap';
import useStore from '@/store/useStore';
import Badge from '@/components/ui/Badge';

function timeAgo(iso) {
  if (!iso) return '—';
  const time = new Date(iso).getTime();
  if (isNaN(time)) return '—';
  const diff = Math.floor((Date.now() - time) / 1000);
  if (diff < 60)   return `${diff}d yang lalu`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m yang lalu`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}j yang lalu`;
  return `${Math.floor(diff / 86400)}h yang lalu`;
}

function RecentCard({ item, onClick }) {
  return (
    <div
      className="recent-card group cursor-pointer border border-white/10 bg-gray-900 hover:bg-white/5 p-4 sm:p-6 hover:-translate-y-1 transition-all duration-300 relative"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-teal-400 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex items-start justify-between gap-3 mb-4">
        <Badge status={item.status} className="rounded-none border-white/20" />
        <span className="text-gray-600 text-[10px] font-mono tracking-widest uppercase flex-shrink-0">{timeAgo(item.checkedAt)}</span>
      </div>

      <p className="text-gray-200 text-sm leading-relaxed line-clamp-2 mb-4 font-serif group-hover:text-white transition-colors">
        {item.claim}
      </p>

      <div className="flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex items-center gap-2">
          <span className="text-gray-600 text-[10px] uppercase tracking-wider font-bold">Confidence</span>
          <span className="text-teal-400 text-xs font-mono">{item.confidence}%</span>
        </div>
        <svg className="text-gray-700 group-hover:text-teal-400 transition-colors" width="14" height="14" fill="none" viewBox="0 0 14 14">
          <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square" strokeLinejoin="miter"/>
        </svg>
      </div>
    </div>
  );
}

export default function RecentChecks() {
  const sectionRef = useRef(null);
  const history    = useStore((s) => s.history);
  const navigate   = useNavigate();

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.recent-card',
        { y: 60, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start:   'top 85%',
          },
          y:        0,
          opacity:  1,
          stagger:  0.2,
          duration: 1.2,
          ease:     'power3.out',
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [history]);

  const handleCardClick = (item) => {
    useStore.getState().setResult(null); // Clear previous result
    useStore.getState().setClaim(item.claim);
    navigate('/result');
  };

  return (
    <section ref={sectionRef} className="recent-section max-w-7xl mx-auto px-4 sm:px-6 md:px-16 py-16 sm:py-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-teal-400 text-xs font-mono tracking-widest uppercase mb-4">Aktivitas Terkini</p>
          <h2 className="text-white text-3xl md:text-4xl font-serif italic">
            Baru Saja <span className="font-sans not-italic font-medium text-gray-200">Diverifikasi</span>
          </h2>
        </div>
        <p className="text-gray-500 text-sm max-w-sm leading-relaxed border-l border-teal-400 pl-4">
          Narasi publik yang baru saja dianalisis secara real-time oleh engine CekNarasi.
        </p>
      </div>

      {/* Grid - Brutalist layout */}
      {history.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 -mx-4 sm:mx-0">
          {history.map((item) => (
            <RecentCard
              key={item.id}
              item={item}
              onClick={() => handleCardClick(item)}
            />
          ))}
        </div>
      ) : (
        <div className="border border-white/10 bg-gray-900 p-12 text-center flex flex-col items-center justify-center">
          <div className="w-12 h-12 mb-4 border border-teal-400/30 flex items-center justify-center opacity-50">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#5DCAA5" strokeWidth="1.5" strokeLinecap="square"/>
            </svg>
          </div>
          <p className="text-gray-400 font-serif italic mb-2">Belum ada aktivitas verifikasi.</p>
          <p className="text-gray-600 text-xs font-mono tracking-widest uppercase">Semua klaim yang Anda cek akan muncul di sini.</p>
        </div>
      )}
    </section>
  );
}
