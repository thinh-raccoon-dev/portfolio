import {
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { useCoarsePointer, useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface SpotlightCardProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'article' | 'li';
  accentRgb?: string;
  children: ReactNode;
}

export function SpotlightCard({
  as = 'div',
  accentRgb,
  className = '',
  style,
  onPointerMove,
  children,
  ...rest
}: SpotlightCardProps) {
  const reducedMotion = useReducedMotionPref();
  const coarsePointer = useCoarsePointer();
  const cardRef = useRef<HTMLElement | null>(null);

  const spotlightEnabled = !reducedMotion && !coarsePointer;

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    onPointerMove?.(e);
    if (!spotlightEnabled) return;
    if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
  };

  const mergedStyle: CSSProperties = accentRgb
    ? ({ ...style, '--spot-rgb': accentRgb } as CSSProperties)
    : style ?? {};

  const Tag = as;

  return (
    <Tag
      ref={cardRef as never}
      onPointerMove={handlePointerMove}
      style={mergedStyle}
      className={`group/spot relative ${className}`}
      {...rest}
    >
      {spotlightEnabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
        >
          <span className="spotlight-surface absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover/spot:opacity-100" />
          <span className="spotlight-border absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 ease-out group-hover/spot:opacity-100" />
        </span>
      )}
      {children}
    </Tag>
  );
}
