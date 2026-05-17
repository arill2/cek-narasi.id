import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

const STATS = [
  { value: 12847, suffix: '+', label: 'Berita Dicek', color: 'text-teal-400' },
  { value: 34,    suffix: '%', label: 'Terindikasi Hoaks', color: 'text-red-400' },
  { value: 10,    suffix: '',  label: 'Media Terpercaya', color: 'text-amber-400' },
];

export default function HeroStats() {
  const containerRef = useRef(null);
  const numbersRef   = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Fade in container
      gsap.from(containerRef.current, {
        y:        20,
        opacity:  0,
        duration: 0.6,
        ease:     'power3.out',
        delay:    1.3,
      });

      // Count-up for each number
      STATS.forEach((stat, i) => {
        const el = numbersRef.current[i];
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val:      stat.value,
          duration: 1.5,
          ease:     'power2.out',
          delay:    1.5 + i * 0.1,
          onUpdate() {
            el.textContent = Math.round(obj.val).toLocaleString('id-ID') + stat.suffix;
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-12"
    >
      {STATS.map((stat, i) => (
        <div key={i} className="text-center">
          <p className={`text-2xl font-medium tracking-tight ${stat.color}`}>
            <span ref={(el) => (numbersRef.current[i] = el)}>0{stat.suffix}</span>
          </p>
          <p className="text-gray-600 text-xs mt-1 tracking-wide">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
