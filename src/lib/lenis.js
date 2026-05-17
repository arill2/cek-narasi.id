import Lenis from '@studio-freight/lenis';

let lenisInstance = null;

export function getLenis() {
  return lenisInstance;
}

export function initLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
  }

  lenisInstance = new Lenis({
    // Longer duration = slower & more cinematic scroll
    duration: 1.6,
    // Cinema-grade easing — very smooth deceleration
    easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    // Linear interpolation factor — lower = silkier but slower to stop
    lerp: 0.08,
    orientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.9,      // Slightly reduced = feels heavier & premium
    touchMultiplier: 1.6,       // Touch stays responsive
    infinite: false,
  });

  return lenisInstance;
}

export function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}
