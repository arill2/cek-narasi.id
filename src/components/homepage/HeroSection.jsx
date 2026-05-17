import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import Marquee from '@/components/ui/Marquee';
import SearchBar from './SearchBar';
import AnimeTextScramble from '@/components/ui/AnimeTextScramble';
import HeroVisual from './HeroVisual';

const MEDIA_PARTNERS = [
  'Kompas', 'Detik', 'Tempo', 'CNN Indonesia', 
  'Antara', 'Tribunnews', 'Liputan6', 'Republika', 'JPNN', 'Katadata'
];

export default function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      // Float animation for background shapes only
      gsap.to('.shape-float', {
        y: 'random(-15, 15)',
        x: 'random(-15, 15)',
        rotation: 'random(-5, 5)',
        duration: 'random(4, 6)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.2,
      });

      // Fade-in ONLY for non-title elements (badge, subtitle, searchbar, visual)
      // The h1 is intentionally excluded — AnimeTextScramble handles it independently
      gsap.fromTo('.hero-fade', 
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 1.0,
          ease: 'power3.out',
          delay: 0.3,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-[92vh] flex flex-col justify-center items-center overflow-hidden bg-noise border-b border-white/10"
    >
      {/* Background Graphic Elements */}
      <div className="absolute top-1/4 left-4 md:left-10 w-20 h-20 md:w-32 md:h-32 border-2 border-teal-400/20 shape-float mix-blend-screen" />
      <div className="absolute bottom-1/4 right-4 md:right-10 w-32 h-32 md:w-48 md:h-48 bg-teal-400/5 shape-float rotate-12" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-dot-matrix opacity-30 pointer-events-none" />

      {/* Main Content Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-16 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-16 mt-24 sm:mt-28 lg:mt-16 mb-16 sm:mb-20">
        
        {/* Left Column */}
        <div className="flex-grow w-full max-w-3xl flex flex-col items-start text-left">

          {/* Badge — fades in via GSAP */}
          <span className="hero-fade inline-block py-1 px-3 border border-teal-400/50 text-teal-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-4 sm:mb-6 bg-teal-400/5 backdrop-blur-sm">
            Platform AI Forensik
          </span>
          
          {/* H1 — NO hero-fade class. Stays fixed in place. Only AnimeTextScramble moves inside it. */}
          <h1 className="text-[2.2rem] sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] text-white tracking-tight font-serif italic">
            <AnimeTextScramble
              text="Memutus Rantai"
              delay={200}
              letterDelay={70}
              scrambleDuration={380}
            />
            <br />
            <span className="font-sans not-italic font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">
              Misinformasi.
            </span>
          </h1>
          
          {/* Subtitle — fades in via GSAP */}
          <p className="hero-fade mt-6 sm:mt-8 text-sm sm:text-lg md:text-xl text-gray-400 max-w-2xl font-serif leading-relaxed border-l-2 border-teal-400 pl-4 sm:pl-6 ml-0 sm:ml-2">
            Verifikasi jutaan klaim dan berita bohong dalam hitungan detik. 
            Sistem kami menyisir <span className="text-white font-medium">10+ media massa terpercaya</span> untuk memberikanmu fakta yang akurat.
          </p>

          {/* SearchBar — fades in via GSAP */}
          <div className="hero-fade w-full max-w-2xl mt-8 sm:mt-10">
            <SearchBar />
          </div>
        </div>

        {/* Right Column: SVG Visual — fades in via GSAP */}
        <div className="hero-fade hidden lg:block flex-shrink-0 w-full max-w-[420px]">
          <HeroVisual />
        </div>

      </div>

      {/* Marquee Footer */}
      <div className="absolute bottom-0 left-0 w-full border-t border-white/5 bg-gray-900/80 backdrop-blur-sm py-3 z-10">
        <Marquee items={MEDIA_PARTNERS} />
      </div>
    </section>
  );
}
