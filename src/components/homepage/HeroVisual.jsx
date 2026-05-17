import { useEffect, useRef } from 'react';
import anime from 'animejs';

export default function HeroVisual() {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Use Anime.js to animate SVG stroke dashoffset for drawing effect
    const animation = anime.timeline({
      loop: false,
    });

    animation
      // 1. Draw the basic layout lines first
      .add({
        targets: svgRef.current.querySelectorAll('.grid-line'),
        strokeDashoffset: [anime.setDashoffset, 0],
        easing: 'easeInOutSine',
        duration: 1500,
        delay: anime.stagger(150),
      })
      // 2. Draw the radar circles
      .add({
        targets: svgRef.current.querySelectorAll('.radar-circle'),
        strokeDashoffset: [anime.setDashoffset, 0],
        easing: 'easeOutQuad',
        duration: 1800,
        delay: anime.stagger(200),
      }, '-=1000')
      // 3. Draw the main brutalist hexagonal scanner & target markers
      .add({
        targets: svgRef.current.querySelectorAll('.target-path'),
        strokeDashoffset: [anime.setDashoffset, 0],
        easing: 'easeInOutExpo',
        duration: 2000,
        delay: anime.stagger(300),
      }, '-=1200')
      // 4. Fade in the digital metadata texts and coordinates
      .add({
        targets: svgRef.current.querySelectorAll('.meta-text'),
        opacity: [0, 0.7],
        translateY: [10, 0],
        easing: 'easeOutBack',
        duration: 1000,
        delay: anime.stagger(100),
      }, '-=800');

    return () => {
      animation.pause();
    };
  }, []);

  return (
    <div className="relative w-full max-w-[420px] h-[420px] bg-gray-900/30 border border-white/5 backdrop-blur-sm flex items-center justify-center p-6 shadow-[8px_8px_0_0_rgba(45,212,191,0.1)]">
      {/* Editorial aesthetic scanner lines */}
      <div className="absolute inset-0 bg-dot-matrix opacity-10 pointer-events-none" />
      
      {/* Corner brackets for brutalist/forensic feel */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-teal-400/40" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-teal-400/40" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-teal-400/40" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-teal-400/40" />

      <svg 
        ref={svgRef}
        width="100%" 
        height="100%" 
        viewBox="0 0 400 400" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Coordinate Crosshairs (Grid Lines) */}
        <line x1="40" y1="200" x2="360" y2="200" stroke="rgba(255,255,255,0.15)" strokeWidth="1" className="grid-line" />
        <line x1="200" y1="40" x2="200" y2="360" stroke="rgba(255,255,255,0.15)" strokeWidth="1" className="grid-line" />
        <line x1="40" y1="40" x2="360" y2="360" stroke="rgba(255,255,255,0.05)" strokeWidth="0.75" strokeDasharray="4 4" className="grid-line" />
        <line x1="40" y1="360" x2="360" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="0.75" strokeDasharray="4 4" className="grid-line" />

        {/* Concentric Radar Rings */}
        <circle cx="200" cy="200" r="140" stroke="rgba(45,212,191,0.2)" strokeWidth="1" strokeDasharray="8 6" className="radar-circle" />
        <circle cx="200" cy="200" r="95" stroke="rgba(45,212,191,0.3)" strokeWidth="1.5" className="radar-circle" />
        <circle cx="200" cy="200" r="50" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="2 4" className="radar-circle" />

        {/* Forensic Hexagonal Scanning Frame */}
        <path 
          d="M200 60 L320 130 L320 270 L200 340 L80 270 L80 130 Z" 
          stroke="#D4FF33" 
          strokeWidth="2" 
          strokeLinecap="round"
          strokeLinejoin="round"
          className="target-path" 
        />

        {/* Target Reticle Crosses */}
        <path d="M200 185 V215 M185 200 H215" stroke="#2DD4BF" strokeWidth="2" className="target-path" />
        <path d="M80 130 H100 V150" stroke="#2DD4BF" strokeWidth="1.5" className="target-path" />
        <path d="M320 130 H300 V150" stroke="#2DD4BF" strokeWidth="1.5" className="target-path" />
        <path d="M80 270 H100 V250" stroke="#2DD4BF" strokeWidth="1.5" className="target-path" />
        <path d="M320 270 H300 V250" stroke="#2DD4BF" strokeWidth="1.5" className="target-path" />

        {/* Techy Metadata Text Overlays */}
        <g className="meta-text" opacity="0">
          <text x="50" y="38" fill="#2DD4BF" fontSize="10" fontFamily="monospace" letterSpacing="1">SYS.LOC: //5173_VERIFY</text>
          <rect x="46" y="28" width="2" height="12" fill="#2DD4BF" />
        </g>

        <g className="meta-text" opacity="0">
          <text x="250" y="380" fill="#D4FF33" fontSize="10" fontFamily="monospace" letterSpacing="1">SCANNING... 87%</text>
          <circle cx="242" cy="376" r="3" fill="#D4FF33" className="animate-pulse" />
        </g>
        
        <g className="meta-text" opacity="0">
          <text x="280" y="70" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">R: 009-X</text>
          <text x="280" y="82" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">Z: 99.4</text>
        </g>
      </svg>
    </div>
  );
}
