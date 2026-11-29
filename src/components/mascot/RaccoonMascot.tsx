import { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';
import { useCoarsePointer, useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { useGazeOffset } from '../../hooks/usePointerPosition';
import type { MascotMood } from '../../types/portfolio';

export interface RaccoonMascotProps {
  variant: 'navbar' | 'seal' | 'peeking';
  mood?: MascotMood;
  speechText?: string;
  className?: string;
}

const SIZE_CLASSES: Record<RaccoonMascotProps['variant'], string> = {
  navbar: 'w-10 h-10',
  seal: 'w-[76px] h-[76px]',
  peeking: 'w-[148px] h-[96px]',
};

export function RaccoonMascot({
  variant,
  mood = 'idle',
  speechText,
  className = '',
}: RaccoonMascotProps) {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPref();
  const coarsePointer = useCoarsePointer();
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const sunglassesOn = theme === 'light';
  const gazeEnabled = !reducedMotion && !coarsePointer;
  const { leftPupilRef, rightPupilRef } = useGazeOffset(
    wrapRef,
    gazeEnabled,
    variant === 'navbar' ? 1.8 : 2.8
  );

  const earTilt =
    mood === 'copied' || mood === 'zalo' || mood === 'telegram'
      ? -5
      : mood === 'email' || mood === 'phone'
        ? 4
        : 0;

  const isPeeking = variant === 'peeking';

  return (
    <div
      ref={wrapRef}
      data-testid={`raccoon-mascot-${variant}`}
      data-sunglasses={sunglassesOn ? 'on' : 'off'}
      data-mood={mood}
      className={`relative inline-flex items-center justify-center select-none ${SIZE_CLASSES[variant]} ${className}`}
    >
      {isPeeking && speechText && (
        <AnimatePresence mode="wait">
          <motion.div
            key={speechText}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -top-12 left-1/2 z-20 w-max max-w-[260px] -translate-x-1/2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-center text-xs font-medium text-[var(--text-primary)] shadow-lg sm:left-full sm:top-1 sm:ml-3 sm:translate-x-0 sm:text-left"
          >
            <span>{speechText}</span>
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-[var(--border-strong)] bg-[var(--bg-surface)] sm:bottom-auto sm:-left-1.5 sm:top-4 sm:translate-x-0 sm:border-b-0 sm:border-l sm:border-r-0 sm:border-t"
            />
          </motion.div>
        </AnimatePresence>
      )}

      <svg
        viewBox={isPeeking ? '0 0 148 96' : '0 0 96 96'}
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <g transform={isPeeking ? 'translate(26, 4)' : 'translate(0, 0)'}>
          {/* Ears with subtle mood perk */}
          <motion.g
            animate={reducedMotion ? undefined : { rotate: earTilt }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            style={{ transformOrigin: '24px 28px' }}
          >
            <path d="M16 32 L24 10 L39 24 Z" fill="#6F7C90" />
            <path d="M21 29 L25.5 16 L34.5 24.5 Z" fill="#F3EFE6" />
          </motion.g>
          <motion.g
            animate={reducedMotion ? undefined : { rotate: -earTilt }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            style={{ transformOrigin: '72px 28px' }}
          >
            <path d="M80 32 L72 10 L57 24 Z" fill="#6F7C90" />
            <path d="M75 29 L70.5 16 L61.5 24.5 Z" fill="#F3EFE6" />
          </motion.g>

          {/* Fluffy head base */}
          <path
            d="M14 52 C14 31 28 20 48 20 C68 20 82 31 82 52 C82 69 68 80 48 80 C28 80 14 69 14 52 Z"
            fill="#8D99AE"
          />
          {/* Cheek fur tufts */}
          <path d="M12 52 L19 46 L18 59 Z" fill="#CFD6E1" />
          <path d="M84 52 L77 46 L78 59 Z" fill="#CFD6E1" />

          {/* Lower cream snout & cheeks */}
          <path
            d="M17 55 C20 69 32 79 48 79 C64 79 76 69 79 55 C71 61 61 63 48 63 C35 63 25 61 17 55 Z"
            fill="#F3EFE6"
          />

          {/* Signature dark raccoon mask */}
          <path
            d="M18 47 C22 37 35 35 44 43 C42 54 27 57 18 47 Z"
            fill="#172033"
          />
          <path
            d="M78 47 C74 37 61 35 52 43 C54 54 69 57 78 47 Z"
            fill="#172033"
          />
          {/* Forehead center stripe */}
          <path d="M44 20.5 L48 53 L52 20.5 Z" fill="#172033" />

          {/* Eye whites & tracked pupils */}
          <circle cx="33" cy="46.5" r="5.3" fill="#F8FAFC" />
          <circle cx="63" cy="46.5" r="5.3" fill="#F8FAFC" />

          <g ref={leftPupilRef}>
            <circle cx="33" cy="46.5" r="2.7" fill="#0B0E14" />
            <circle cx="34.2" cy="45.3" r="1.05" fill="#FF9640" />
          </g>
          <g ref={rightPupilRef}>
            <circle cx="63" cy="46.5" r="2.7" fill="#0B0E14" />
            <circle cx="64.2" cy="45.3" r="1.05" fill="#FF9640" />
          </g>

          {/* Signature glasses frame matching the portrait */}
          <rect
            x="22"
            y="39"
            width="22"
            height="14.5"
            rx="5"
            fill="none"
            stroke={theme === 'dark' ? '#0B0E14' : '#183059'}
            strokeWidth="2.8"
          />
          <rect
            x="52"
            y="39"
            width="22"
            height="14.5"
            rx="5"
            fill="none"
            stroke={theme === 'dark' ? '#0B0E14' : '#183059'}
            strokeWidth="2.8"
          />
          <line
            x1="44"
            y1="45.5"
            x2="52"
            y2="45.5"
            stroke={theme === 'dark' ? '#0B0E14' : '#183059'}
            strokeWidth="2.6"
          />
          {/* Subtle amber temple glint */}
          <line x1="17" y1="43" x2="22" y2="44.5" stroke="#FF9640" strokeWidth="2" strokeLinecap="round" />
          <line x1="79" y1="43" x2="74" y2="44.5" stroke="#FF9640" strokeWidth="2" strokeLinecap="round" />

          {/* Animated Dark Shades dropping down when Light Mode is active */}
          <motion.g
            initial={false}
            animate={{
              opacity: sunglassesOn ? 1 : 0,
              y: sunglassesOn ? 0 : -11,
            }}
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : { type: 'spring', stiffness: 320, damping: 24 }
            }
          >
            <rect x="23.2" y="40.2" width="19.6" height="12.1" rx="3.8" fill="#121824" fillOpacity="0.93" />
            <rect x="53.2" y="40.2" width="19.6" height="12.1" rx="3.8" fill="#121824" fillOpacity="0.93" />
            <path d="M27 50 L33 42" stroke="#FF9640" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M57 50 L63 42" stroke="#FF9640" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
          </motion.g>

          {/* Snout, nose & playful mouth */}
          <ellipse cx="48" cy="61.5" rx="9" ry="6.5" fill="#FFFFFF" />
          <ellipse cx="48" cy="59.5" rx="4.8" ry="3.4" fill="#121824" />
          <ellipse cx="46.8" cy="58.6" rx="1.4" ry="0.9" fill="#94A3B8" />
          <path
            d={
              mood === 'copied' || sunglassesOn
                ? 'M42.5 66.2 Q48 70.6 53.5 66.2'
                : 'M43.5 66.5 Q48 69.2 52.5 66.5'
            }
            fill="none"
            stroke="#182235"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Tiny crisp collar cue referencing the navy suit */}
          {!isPeeking && (
            <g>
              <path d="M35 77 L48 87 L61 77 L56 88 L40 88 Z" fill="#183059" />
              <path d="M43 78 L48 84 L53 78 Z" fill="#F3EFE6" />
            </g>
          )}
        </g>

        {/* Paws gripping the Contact card top border in peeking variant */}
        {isPeeking && (
          <g>
            <motion.g
              animate={
                reducedMotion
                  ? undefined
                  : mood === 'copied' || mood === 'zalo' || mood === 'telegram'
                    ? { y: [0, -5, 0] }
                    : { y: 0 }
              }
              transition={{ duration: 0.45 }}
            >
              <rect x="20" y="74" width="22" height="16" rx="8" fill="#172033" />
              <line x1="26" y1="81" x2="26" y2="88" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="31" y1="80" x2="31" y2="88" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="36" y1="81" x2="36" y2="88" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
            </motion.g>
            <motion.g
              animate={
                reducedMotion
                  ? undefined
                  : mood === 'email' || mood === 'phone' || mood === 'github'
                    ? { y: [0, -5, 0] }
                    : { y: 0 }
              }
              transition={{ duration: 0.45 }}
            >
              <rect x="106" y="74" width="22" height="16" rx="8" fill="#172033" />
              <line x1="112" y1="81" x2="112" y2="88" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="117" y1="80" x2="117" y2="88" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="122" y1="81" x2="122" y2="88" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
            </motion.g>
          </g>
        )}
      </svg>
    </div>
  );
}
