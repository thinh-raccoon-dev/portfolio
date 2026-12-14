import { useEffect, useRef, useState } from 'react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface CountUpNumberProps {
  value: number;
  active?: boolean;
  durationMs?: number;
  className?: string;
}

export function CountUpNumber({
  value,
  active = true,
  durationMs = 700,
  className = '',
}: CountUpNumberProps) {
  const reducedMotion = useReducedMotionPref();
  const [display, setDisplay] = useState<number>(() => (reducedMotion ? value : 0));
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      hasCompletedRef.current = true;
      return;
    }

    if (!active) {
      return;
    }

    if (hasCompletedRef.current) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        hasCompletedRef.current = true;
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, active, durationMs, reducedMotion]);

  return <span className={className}>{reducedMotion ? value : display}</span>;
}
