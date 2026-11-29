import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  isAmber: boolean;
}

export function NocturnalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let visible = true;
    let rafId = 0;

    const particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 22 : 42;
      particles.length = 0;
      for (let i = 0; i < targetCount; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.24,
          r: 1.1 + Math.random() * 1.9,
          isAmber: i % 4 === 0,
        });
      }
    };

    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onResize = () => resize();
    window.addEventListener('resize', onResize, { passive: true });

    const draw = () => {
      if (visible && width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          for (let j = i + 1; j < particles.length; j += 1) {
            const q = particles[j];
            const dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < 130) {
              const alpha = (1 - dist / 130) * (theme === 'dark' ? 0.14 : 0.1);
              ctx.strokeStyle =
                theme === 'dark'
                  ? `rgba(166, 177, 194, ${alpha.toFixed(3)})`
                  : `rgba(24, 48, 89, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = p.isAmber
            ? theme === 'dark'
              ? 'rgba(255, 150, 64, 0.72)'
              : 'rgba(217, 107, 22, 0.45)'
            : theme === 'dark'
              ? 'rgba(243, 239, 230, 0.35)'
              : 'rgba(24, 48, 89, 0.25)';

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
    };
  }, [theme, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
    />
  );
}
