import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Global GSAP defaults — smoother, more cinematic
gsap.defaults({
  ease: 'power3.out',
  duration: 0.9,
});

// Prevent GSAP from lagging behind on fast scroll
gsap.ticker.lagSmoothing(500, 33);

export { gsap, ScrollTrigger };
