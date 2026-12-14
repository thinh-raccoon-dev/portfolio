import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

const MARQUEE_ITEMS = [
  'React 19',
  'TypeScript Strict',
  'Three.js · WebGL',
  'GSAP ScrollTrigger',
  '60fps Motion',
  'Tailwind CSS 4',
  'Node.js & Express 5',
  'MongoDB',
  'Next.js',
  'Cloudflare Workers',
] as const;

interface MarqueeTrackProps {
  paused: boolean;
}

function ActiveMarqueeTrack({ paused }: MarqueeTrackProps) {
  const baseX = useMotionValue(0);
  const directionRef = useRef(-1);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 320,
  });
  const velocityFactor = useTransform(smoothVelocity, [-2400, 0, 2400], [-3.6, 0, 3.6]);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    const vf = velocityFactor.get();

    if (vf < -0.12) {
      directionRef.current = 1;
    } else if (vf > 0.12) {
      directionRef.current = -1;
    }

    const basePctPerSec = paused ? 0.85 : 2.8;
    const boostPctPerSec = Math.min(Math.abs(vf), 3.6) * 2.1;
    const step = directionRef.current * (basePctPerSec + boostPctPerSec) * dt;

    let next = baseX.get() + step;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v.toFixed(4)}%`);

  return (
    <motion.div
      style={{ x }}
      className="flex w-max shrink-0 items-center will-change-transform"
    >
      {[0, 1].map((dupIdx) => (
        <div
          key={dupIdx}
          aria-hidden={dupIdx === 1}
          className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
        >
          {MARQUEE_ITEMS.map((item) => (
            <span
              key={`${dupIdx}-${item}`}
              className="inline-flex items-center gap-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] sm:gap-8 sm:text-[13px]"
            >
              <span className="transition-colors duration-200 hover:text-[var(--text-primary)]">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[var(--accent-primary)]/75"
              />
            </span>
          ))}
        </div>
      ))}
    </motion.div>
  );
}

export function KineticMarquee() {
  const reducedMotion = useReducedMotionPref();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (reducedMotion || !containerRef.current || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: '80px 0px', threshold: 0.01 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      data-testid="kinetic-marquee"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 py-3.5 backdrop-blur-sm"
    >
      {reducedMotion ? (
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4">
          {MARQUEE_ITEMS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rotate-45 bg-[var(--accent-primary)]/75"
              />
            </span>
          ))}
        </div>
      ) : (
        <div className="mask-fade-x overflow-hidden">
          {isVisible ? (
            <ActiveMarqueeTrack paused={isHovered} />
          ) : (
            <div className="flex w-max items-center gap-8 px-6 opacity-60">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
