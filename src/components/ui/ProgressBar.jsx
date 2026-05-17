import React, { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { scoreColorHex } from '@/utils/scoreColor';

const ProgressBar = React.memo(function ProgressBar({ value = 0, className = '' }) {
  const barRef  = useRef(null);
  const prevVal = useRef(0);

  useEffect(() => {
    if (!barRef.current) return;

    const tween = gsap.to(barRef.current, {
      width:    `${value}%`,
      duration: 1.2,
      ease:     'power2.out',
      delay:    0.3,
    });

    prevVal.current = value;

    // WAJIB: cleanup
    return () => tween.kill();
  }, [value]);

  const color = scoreColorHex(value);

  return (
    <div className={['w-full h-1.5 bg-white/8 rounded-full overflow-hidden', className].join(' ')}>
      <div
        ref={barRef}
        className="h-full rounded-full"
        style={{ width: `${prevVal.current}%`, backgroundColor: color, transition: 'background-color 0.3s ease' }}
      />
    </div>
  );
});

export default ProgressBar;
