import type { RefObject } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface StudioAtmosphereProps {
  glowRef?: RefObject<HTMLDivElement | null>;
}

export function StudioAtmosphere({ glowRef }: StudioAtmosphereProps) {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPref();

  return (
    <div
      data-testid="studio-atmosphere"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural perspective grid */}
      <div className="studio-grid absolute inset-0 opacity-85" />

      {/* Rotating GPU-composited Houdini aurora field */}
      <div
        className={`studio-aurora-conic absolute -inset-x-24 -top-40 h-[640px] rounded-full blur-3xl ${
          reducedMotion ? 'opacity-45' : 'opacity-80'
        }`}
      />

      {/* Pointer-reactive studio ambient light (updated via CSS vars, zero React re-renders) */}
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(560px circle at var(--hero-x, 72%) var(--hero-y, 34%), rgba(255, 150, 64, 0.14), rgba(43, 76, 126, 0.08) 45%, transparent 72%)'
              : 'radial-gradient(560px circle at var(--hero-x, 72%) var(--hero-y, 34%), rgba(166, 68, 0, 0.1), rgba(24, 48, 89, 0.06) 45%, transparent 72%)',
        }}
      />

      {/* Fine analog film grain */}
      <div className="studio-grain absolute inset-0" />
    </div>
  );
}
