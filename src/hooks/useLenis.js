import { useEffect } from 'react';
import { initLenis, destroyLenis, getLenis } from '@/lib/lenis';
import { gsap } from '@/lib/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useLenis() {
  useEffect(() => {
    const lenis = initLenis();

    // Connect Lenis scroll events to GSAP ScrollTrigger
    // This is the official recommended integration pattern
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    // Drive Lenis via GSAP's RAF loop for perfectly synchronized animations
    const rafCallback = gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Tell GSAP to NOT add its own requestAnimationFrame
    // since Lenis is now driving it via ticker
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafCallback);
      destroyLenis();
    };
  }, []);

  return getLenis;
}
