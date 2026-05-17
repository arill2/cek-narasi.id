import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import ConfidenceScore from './ConfidenceScore';
import AIConclusion    from './AIConclusion';
import SourceList      from './SourceList';
import { SkeletonCard } from '@/components/ui/Skeleton';

export default function ResultSidebar({ result, loading }) {
  const sidebarRef = useRef(null);

  useEffect(() => {
    if (!result || !sidebarRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.sidebar-section', {
        y:        40,
        opacity:  0,
        stagger:  0.2,
        duration: 1.2,
        ease:     'power3.out',
        delay:    0.4,
      });
    }, sidebarRef);

    return () => ctx.revert();
  }, [result]);

  if (loading) {
    return (
      <div className="p-5 space-y-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (!result) {
    return (
      <div className="p-5 flex flex-col items-center justify-center h-full text-center">
        <div className="w-12 h-12 rounded-xl bg-teal-400/8 flex items-center justify-center mb-3">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
            <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0 0h18" stroke="#5DCAA5" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <p className="text-gray-600 text-xs leading-relaxed">
          Masukkan narasi di beranda untuk melihat hasil analisis
        </p>
      </div>
    );
  }

  return (
    <div ref={sidebarRef} className="p-4 sm:p-5 space-y-4">
      <div className="sidebar-section">
        <ConfidenceScore score={result.confidence} status={result.status} />
      </div>
      <div className="sidebar-section">
        <AIConclusion conclusion={result.conclusion} />
      </div>
      <div className="sidebar-section">
        <SourceList sources={result.sources || []} />
      </div>
    </div>
  );
}
