import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * Reusable GSAP animation hook.
 * @param {(context: gsap.Context, ref: React.RefObject) => void} animateFn
 * @param {Array} deps - dependency array
 * @returns {React.RefObject} ref to attach to target element
 */
export function useGSAP(animateFn, deps = []) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      animateFn(ctx, ref);
    }, ref);

    // WAJIB: cleanup saat unmount
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
