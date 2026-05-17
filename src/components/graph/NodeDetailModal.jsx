import { useEffect, useRef, useCallback } from 'react';
import { gsap } from '@/lib/gsap';
import { statusConfig } from '@/utils/scoreColor';

export default function NodeDetailModal({ node, onClose }) {
  const overlayRef = useRef(null);
  const cardRef    = useRef(null);

  // Open animation
  useEffect(() => {
    if (!overlayRef.current || !cardRef.current) return;

    const ctx = gsap.context(() => {
      // Backdrop fade in
      gsap.fromTo(overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      // Card slide up from bottom
      gsap.fromTo(cardRef.current,
        { y: 60, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out', delay: 0.05 }
      );
    });

    return () => ctx.revert();
  }, []);

  // Close with animation
  const handleClose = useCallback(() => {
    gsap.to(cardRef.current, {
      y: 40, opacity: 0, scale: 0.96, duration: 0.3, ease: 'power2.in',
    });
    gsap.to(overlayRef.current, {
      opacity: 0, duration: 0.3, ease: 'power2.in', delay: 0.05,
      onComplete: onClose,
    });
  }, [onClose]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && handleClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleClose]);

  if (!node) return null;

  const config = statusConfig(node.status);
  // Security: only allow http/https URLs to prevent javascript: XSS
  const isSafeUrl = (url) => {
    if (!url || url === '#') return false;
    try {
      const parsed = new URL(url);
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  };
  const hasUrl = isSafeUrl(node.url);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => e.target === overlayRef.current && handleClose()}
    >
      <div
        ref={cardRef}
        className="w-full max-w-lg bg-gray-900 border-2 border-white/10 shadow-[4px_4px_0_0_#D4FF33] sm:shadow-[8px_8px_0_0_#D4FF33] relative"
      >
        {/* Top accent line in status color */}
        <div className="h-1 w-full" style={{ backgroundColor: config.dot }} />

        {/* Header */}
        <div className="flex items-start justify-between p-4 sm:p-6 border-b border-white/10">
          <div className="flex items-center gap-3 sm:gap-4">
            <div
              className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center flex-shrink-0 font-serif italic text-white text-sm sm:text-lg"
              style={{ backgroundColor: config.dot }}
            >
              {node.name?.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-white text-lg sm:text-xl font-bold tracking-tight">{node.name}</h2>
              <span
                className="text-[10px] sm:text-xs uppercase tracking-widest font-bold font-mono mt-1 inline-block"
                style={{ color: config.dot }}
              >
                {config.label}
              </span>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={handleClose}
            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-white border border-white/10 hover:border-white/30 transition-colors flex-shrink-0"
            aria-label="Tutup"
          >
            <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
          {/* Headline */}
          {node.headline && (
            <div>
              <p className="text-gray-500 text-[10px] font-mono tracking-widest uppercase mb-2">Judul Berita</p>
              <p className="text-white text-sm sm:text-base font-serif italic leading-relaxed border-l-2 pl-3 sm:pl-4" style={{ borderColor: config.dot }}>
                "{node.headline}"
              </p>
            </div>
          )}

          {/* Relevance Note */}
          {node.relevanceNote && (
            <div>
              <p className="text-gray-500 text-[10px] font-mono tracking-widest uppercase mb-2">Analisis AI</p>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-serif">
                {node.relevanceNote}
              </p>
            </div>
          )}

          {/* Metadata row */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4 border-t border-white/5">
            <div>
              <p className="text-gray-600 text-[10px] font-mono uppercase tracking-wider mb-1">Status Verifikasi</p>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold uppercase tracking-wider"
                style={{ backgroundColor: config.dot + '22', color: config.dot, border: `1px solid ${config.dot}44` }}
              >
                <span className="w-1.5 h-1.5 rounded-none" style={{ backgroundColor: config.dot }} />
                {config.label}
              </div>
            </div>

            {node.publishedAt && (
              <div>
                <p className="text-gray-600 text-[10px] font-mono uppercase tracking-wider mb-1">Tanggal</p>
                <p className="text-gray-400 text-xs font-mono">{node.publishedAt}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer CTA */}
        {hasUrl && (
          <div className="px-4 sm:px-6 pb-4 sm:pb-6">
            <a
              href={node.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs sm:text-sm font-bold uppercase tracking-widest border-2 border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-gray-900 transition-all duration-300"
            >
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Baca Artikel Asli
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
