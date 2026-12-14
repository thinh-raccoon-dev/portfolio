import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/profile';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { RaccoonMascot } from '../mascot/RaccoonMascot';

export const CURTAIN_SESSION_KEY = 'raccoon-curtain-seen';

function hasSeenCurtain(): boolean {
  try {
    return window.sessionStorage.getItem(CURTAIN_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markCurtainSeen(): void {
  try {
    window.sessionStorage.setItem(CURTAIN_SESSION_KEY, '1');
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
}

export interface SignatureCurtainProps {
  onRevealStart?: () => void;
}

export function SignatureCurtain({ onRevealStart }: SignatureCurtainProps) {
  const reducedMotion = useReducedMotionPref();
  const [phase, setPhase] = useState<'visible' | 'lifting' | 'gone'>(() => {
    if (typeof window === 'undefined' || reducedMotion || hasSeenCurtain()) {
      return 'gone';
    }
    return 'visible';
  });

  const revealedRef = useRef(false);
  const onRevealRef = useRef(onRevealStart);

  useEffect(() => {
    onRevealRef.current = onRevealStart;
  }, [onRevealStart]);

  const notifyRevealOnce = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    onRevealRef.current?.();
  }, []);

  const dismissImmediately = useCallback(() => {
    markCurtainSeen();
    notifyRevealOnce();
    setPhase('gone');
  }, [notifyRevealOnce]);

  useEffect(() => {
    if (reducedMotion || phase === 'gone') {
      notifyRevealOnce();
      if (phase !== 'gone') setPhase('gone');
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        dismissImmediately();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const timer =
      phase === 'visible'
        ? window.setTimeout(() => {
            markCurtainSeen();
            notifyRevealOnce();
            setPhase('lifting');
          }, 820)
        : window.setTimeout(() => {
            setPhase('gone');
          }, 520);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [reducedMotion, phase, notifyRevealOnce, dismissImmediately]);

  if (phase === 'gone') {
    return null;
  }

  return (
    <motion.div
      data-testid="signature-curtain"
      aria-hidden="true"
      onClick={dismissImmediately}
      initial={{ y: '0%' }}
      animate={phase === 'lifting' ? { y: '-100%' } : { y: '0%' }}
      transition={{ duration: 0.46, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[60] flex cursor-pointer items-center justify-center overflow-hidden bg-[var(--bg-base)]"
    >
      <div className="studio-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="studio-grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 shadow-xl"
        >
          <RaccoonMascot variant="navbar" />
        </motion.div>

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.38, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            {PROFILE.handle}
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.32, delay: 0.2 }}
          className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-primary)]"
        >
          Creative Full-stack · 60fps
        </motion.p>

        <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-[var(--border-subtle)]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.68, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left bg-[var(--accent-primary)]"
          />
        </div>
      </div>
    </motion.div>
  );
}
