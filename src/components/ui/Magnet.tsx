import { useEffect, useRef, type ReactNode } from 'react';
import { useCoarsePointer, useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

export function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}: MagnetProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef(false);
  const reducedMotion = useReducedMotionPref();
  const coarsePointer = useCoarsePointer();

  const enabled = !reducedMotion && !coarsePointer;

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!enabled || !outer || !inner) {
      if (inner) {
        inner.style.transform = 'translate3d(0px, 0px, 0px)';
      }
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
      const rect = outer.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const withinX = e.clientX >= rect.left - padding && e.clientX <= rect.right + padding;
      const withinY = e.clientY >= rect.top - padding && e.clientY <= rect.bottom + padding;

      if (withinX && withinY) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = (e.clientX - centerX) / Math.max(strength, 0.5);
        const dy = (e.clientY - centerY) / Math.max(strength, 0.5);
        inner.style.transition = activeTransition;
        inner.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px)`;
        activeRef.current = true;
      } else if (activeRef.current) {
        inner.style.transition = inactiveTransition;
        inner.style.transform = 'translate3d(0px, 0px, 0px)';
        activeRef.current = false;
      }
    };

    const onMouseLeaveWindow = () => {
      if (activeRef.current) {
        inner.style.transition = inactiveTransition;
        inner.style.transform = 'translate3d(0px, 0px, 0px)';
        activeRef.current = false;
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeaveWindow);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
    };
  }, [enabled, padding, strength, activeTransition, inactiveTransition]);

  return (
    <div ref={outerRef} className={className}>
      <div
        ref={innerRef}
        style={{
          willChange: enabled ? 'transform' : undefined,
          transform: 'translate3d(0px, 0px, 0px)',
          transition: inactiveTransition,
        }}
      >
        {children}
      </div>
    </div>
  );
}
