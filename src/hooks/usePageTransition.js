import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * usePageTransition — smooth fade-up entry when component mounts (page load).
 * Call this once at the top of any page component.
 */
export function usePageTransition() {
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!wrapperRef.current) return;

    // Page enters from below with a subtle fade
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapperRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'all', // Clean up inline styles after animation
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return wrapperRef;
}
