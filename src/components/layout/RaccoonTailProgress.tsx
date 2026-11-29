import { useEffect, useRef } from 'react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export function RaccoonTailProgress() {
  const fillRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const updateProgress = () => {
      const el = fillRef.current;
      if (!el) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-testid="raccoon-tail-progress"
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-1.5 bg-[var(--bg-elevated)]/60"
    >
      <div
        ref={fillRef}
        className={`raccoon-tail-track relative h-full w-full origin-left ${
          reducedMotion ? '' : 'will-change-transform'
        }`}
        style={{ transform: 'scaleX(0)' }}
      >
        <span className="absolute right-0 top-0 h-full w-3 rounded-r-full bg-[var(--accent-primary)] shadow-[0_0_12px_var(--accent-primary)]" />
      </div>
    </div>
  );
}
