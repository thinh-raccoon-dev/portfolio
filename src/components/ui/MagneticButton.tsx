import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useCoarsePointer, useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticButton({
  children,
  strength = 1,
  className = '',
}: MagneticButtonProps) {
  const reducedMotion = useReducedMotionPref();
  const coarsePointer = useCoarsePointer();
  const wrapRef = useRef<HTMLSpanElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const enabled = !reducedMotion && !coarsePointer;

  const handlePointerMove = (e: ReactPointerEvent<HTMLSpanElement>) => {
    if (!enabled || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
    const maxX = 7 * strength;
    const maxY = 5 * strength;
    rawX.set(Math.max(-maxX, Math.min(maxX, relX * maxX)));
    rawY.set(Math.max(-maxY, Math.min(maxY, relY * maxY)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.span
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={enabled ? { x, y } : undefined}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.span>
  );
}
