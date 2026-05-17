import React, { useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import Badge from '@/components/ui/Badge';
import anime from 'animejs';

const CenterNode = React.memo(function CenterNode({ data }) {
  const scoreRef = useRef(null);

  useEffect(() => {
    if (!scoreRef.current || typeof data.confidence !== 'number') return;

    const targets = { value: 0 };
    const scoreVal = data.confidence;

    const anim = anime({
      targets: targets,
      value: scoreVal,
      duration: 2000,
      easing: 'easeOutExpo',
      delay: 800, // Delay slightly to sync with the graph slide-up reveal
      update: (anim) => {
        const currentVal = Math.round(targets.value);
        if (anim.progress < 100) {
          const glitchedVal = Math.random() > 0.7 
            ? Math.floor(Math.random() * 100)
            : currentVal;
          if (scoreRef.current) {
            scoreRef.current.textContent = glitchedVal + '%';
          }
        } else {
          if (scoreRef.current) {
            scoreRef.current.textContent = scoreVal + '%';
          }
        }
      }
    });

    return () => anim.pause();
  }, [data.confidence]);

  return (
    <div className="center-node graph-center-node bg-gray-900 border-2 border-teal-400 p-4 sm:p-6 md:p-8 w-[85vw] sm:w-[380px] max-w-[380px] shadow-[4px_4px_0_0_#D4FF33] md:shadow-[6px_6px_0_0_#D4FF33]">
      <Handle type="source" position={Position.Right} style={{ opacity: 0 }} />

      <div className="flex flex-col items-start gap-4">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-teal-400 rounded-none animate-pulse-slow" />
          <p className="text-teal-400 text-sm font-mono tracking-widest uppercase font-bold">Target Narasi</p>
        </div>

        <p className="text-white text-xl font-serif italic leading-relaxed">
          "{data.label}"
        </p>

        <div className="flex items-center justify-between w-full mt-4 pt-5 border-t border-white/20">
          {data.status && (
            <Badge status={data.status} className="rounded-none border-white/20 px-4 py-2 text-sm" />
          )}

          {typeof data.confidence === 'number' && (
            <p ref={scoreRef} className="text-teal-400 text-lg font-mono font-bold">0%</p>
          )}
        </div>
      </div>
    </div>
  );
});

export default CenterNode;
