import { useEffect, useRef } from 'react';

interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

const sharedPointer: PointerState = {
  x: 0,
  y: 0,
  active: false,
};

let listenerCount = 0;

function onWindowPointerMove(e: PointerEvent) {
  sharedPointer.x = e.clientX;
  sharedPointer.y = e.clientY;
  sharedPointer.active = true;
}

export function useGazeOffset(
  containerRef: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  maxOffset = 2.6
) {
  const leftPupilRef = useRef<SVGGElement | null>(null);
  const rightPupilRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      if (leftPupilRef.current) leftPupilRef.current.style.transform = 'translate(0px, 0px)';
      if (rightPupilRef.current) rightPupilRef.current.style.transform = 'translate(0px, 0px)';
      return;
    }

    if (listenerCount === 0) {
      window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    }
    listenerCount += 1;

    let rafId = 0;
    let curX = 0;
    let curY = 0;

    const tick = () => {
      const el = containerRef.current;
      let targetX = 0;
      let targetY = 0;

      if (el && sharedPointer.active) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = sharedPointer.x - cx;
        const dy = sharedPointer.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const factor = Math.min(dist / 260, 1);
        targetX = (dx / dist) * maxOffset * factor;
        targetY = (dy / dist) * maxOffset * factor;
      }

      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;

      const transform = `translate(${curX.toFixed(2)}px, ${curY.toFixed(2)}px)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = transform;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = transform;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      listenerCount = Math.max(0, listenerCount - 1);
      if (listenerCount === 0) {
        window.removeEventListener('pointermove', onWindowPointerMove);
      }
    };
  }, [containerRef, enabled, maxOffset]);

  return { leftPupilRef, rightPupilRef };
}
