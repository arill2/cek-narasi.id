import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

const STEPS = [
  {
    number: '01',
    title: 'Masukkan Narasi',
    desc: 'Ketik atau tempel judul berita, narasi, atau klaim yang ingin kamu verifikasi ke dalam kotak pencarian.',
  },
  {
    number: '02',
    title: 'AI Menganalisis',
    desc: 'Sistem AI kami mengecek silang narasi ke 10+ media terpercaya Indonesia secara otomatis dan real-time.',
  },
  {
    number: '03',
    title: 'Lihat Hasil Visual',
    desc: 'Hasil ditampilkan sebagai graph interaktif dengan confidence score dan kesimpulan AI yang mudah dipahami.',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hiw-step', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start:   'top 75%',
        },
        y:        60,
        opacity:  0,
        stagger:  0.2,
        duration: 1.2,
        ease:     'power3.out',
      });

      gsap.from('.hiw-connector', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start:   'top 75%',
        },
        scaleX:  0,
        opacity: 0,
        duration: 0.6,
        delay:   0.4,
        stagger: 0.15,
        ease:    'power2.out',
        transformOrigin: 'left center',
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 py-16 sm:py-24 border-t border-white/10 bg-noise relative">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-dot-matrix opacity-20 pointer-events-none mix-blend-screen" />

      {/* Header */}
      <div className="mb-16 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-teal-400 text-xs font-mono tracking-widest uppercase mb-4">Cara Kerja</p>
          <h2 className="text-white text-3xl md:text-5xl font-serif italic">
            Tiga Langkah, <br />
            <span className="font-sans not-italic font-medium text-gray-200">Hasil Instan.</span>
          </h2>
        </div>
        <p className="text-gray-500 text-sm max-w-sm leading-relaxed border-l border-teal-400 pl-4">
          Proses verifikasi yang cepat dan transparan, didukung kecerdasan buatan terkini untuk memutus rantai misinformasi.
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative z-10 border-t border-l border-white/10">
        {STEPS.map((step, i) => (
          <div key={i} className="hiw-step border-b border-r border-white/10 p-6 sm:p-8 hover:bg-white/5 transition-colors duration-300 flex flex-col">
            
            {/* Number */}
            <div className="text-teal-400 text-4xl sm:text-6xl font-serif italic mb-6 sm:mb-12 opacity-80">
              {step.number}
            </div>

            <h3 className="text-white text-xl font-medium mb-3 font-sans tracking-tight uppercase">{step.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed flex-1">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
