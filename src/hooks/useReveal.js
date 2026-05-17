import { useEffect } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * useReveal — Global data-animate scroll reveal system.
 * Add data-animate="fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale-in"
 * to any element to get a smooth entrance animation on scroll.
 * 
 * @param {React.RefObject} containerRef — scope ref for GSAP context
 * @param {any[]} deps — re-run when deps change (e.g. when data loads)
 */
export function useReveal(containerRef, deps = []) {
  useEffect(() => {
    if (!containerRef?.current) return;

    const ctx = gsap.context(() => {
      // ── Fade Up (default reveal)
      gsap.utils.toArray('[data-animate="fade-up"]').forEach((el) => {
        gsap.fromTo(el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ── Fade In (opacity only)
      gsap.utils.toArray('[data-animate="fade-in"]').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ── Slide from Left
      gsap.utils.toArray('[data-animate="slide-left"]').forEach((el) => {
        gsap.fromTo(el,
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ── Slide from Right
      gsap.utils.toArray('[data-animate="slide-right"]').forEach((el) => {
        gsap.fromTo(el,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ── Scale In
      gsap.utils.toArray('[data-animate="scale-in"]').forEach((el) => {
        gsap.fromTo(el,
          { scale: 0.92, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ── Staggered children
      gsap.utils.toArray('[data-animate-stagger]').forEach((parent) => {
        const children = parent.children;
        gsap.fromTo(children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: parseFloat(parent.dataset.animateStagger) || 0.15,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: parent,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
