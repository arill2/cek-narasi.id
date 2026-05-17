import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { scoreColorHex, scoreColorClass } from '@/utils/scoreColor';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';

export default function ConfidenceScore({ score = 0, status }) {
  const numberRef = useRef(null);
  const largeNumberRef = useRef(null);

  useEffect(() => {
    if (!numberRef.current || !largeNumberRef.current) return;

    const targets = { value: 0 };

    const anim = anime({
      targets: targets,
      value: score,
      duration: 2000,
      easing: 'easeOutExpo',
      delay: 500,
      update: (anim) => {
        const currentVal = Math.round(targets.value);
        
        if (anim.progress < 100) {
          // Digital glitch scramble: 30% chance to show a random scrambling digit
          const glitchedVal = Math.random() > 0.7 
            ? Math.floor(Math.random() * 100)
            : currentVal;
            
          if (numberRef.current) {
            numberRef.current.textContent = glitchedVal + '%';
          }
          if (largeNumberRef.current) {
            largeNumberRef.current.textContent = glitchedVal + '%';
          }
        } else {
          // Final exact score
          if (numberRef.current) {
            numberRef.current.textContent = score + '%';
          }
          if (largeNumberRef.current) {
            largeNumberRef.current.textContent = score + '%';
          }
        }
      }
    });

    return () => anim.pause();
  }, [score]);

  return (
    <div className="rounded-none border border-white/10 bg-gray-900 p-6 relative">
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-white/20" />

      <p className="text-gray-500 text-[10px] font-mono tracking-widest uppercase mb-6">
        [ Confidence Score ]
      </p>

      {/* Score ring + number */}
      <div className="flex items-center gap-6 mb-6">
        <div
          className="w-16 h-16 rounded-none flex items-center justify-center flex-shrink-0"
          style={{
            background: `conic-gradient(${scoreColorHex(score)} ${score}%, rgba(255,255,255,0.05) 0%)`,
          }}
        >
          <div className="w-14 h-14 rounded-none bg-gray-900 flex items-center justify-center border border-white/5">
            <span
              ref={numberRef}
              className={`text-base font-bold font-mono confidence-number ${scoreColorClass(score)}`}
            >
              0%
            </span>
          </div>
        </div>

        <div>
          <p 
            ref={largeNumberRef}
            className={`text-3xl font-serif italic mb-1 ${scoreColorClass(score)}`}
          >
            0%
          </p>
          <Badge status={status} className="rounded-none border-white/20" />
        </div>
      </div>

      <ProgressBar value={score} />

      {/* Score legend */}
      <div className="mt-5 pt-4 border-t border-white/5 grid grid-cols-2 gap-y-2 gap-x-4 sm:grid-cols-2">
        {[
          { range: '80–100%', label: 'Valid', color: '#1D9E75' },
          { range: '60–79%',  label: 'Sebagian', color: '#BA7517' },
          { range: '40–59%',  label: 'Meragukan', color: '#F97316' },
          { range: '0–39%',   label: 'Hoaks', color: '#E24B4A' },
        ].map((item) => (
          <div key={item.range} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-none flex-shrink-0" style={{ backgroundColor: item.color }} />
            <span className="text-gray-600 text-[10px] uppercase tracking-wider">{item.range} <span className="opacity-50">{item.label}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}
