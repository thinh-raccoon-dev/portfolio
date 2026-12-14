import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, FileDown, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { assetUrl } from '../../lib/assets';
import { useCoarsePointer, useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { StudioAtmosphere } from '../mascot/StudioAtmosphere';
import { RaccoonMascot } from '../mascot/RaccoonMascot';
import { MagneticButton } from '../ui/MagneticButton';
import { CountUpNumber } from '../ui/CountUpNumber';

export interface HeroProps {
  introReady?: boolean;
}

export function Hero({ introReady = true }: HeroProps) {
  const { locale, t } = useLanguage();
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPref();
  const coarsePointer = useCoarsePointer();

  const [sealHovered, setSealHovered] = useState(false);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const allowInteractive = !reducedMotion && !coarsePointer;

  // Zero-re-render spring motion values for multi-layer 3D portrait parallax
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const springX = useSpring(normX, { stiffness: 210, damping: 22, mass: 0.65 });
  const springY = useSpring(normY, { stiffness: 210, damping: 22, mass: 0.65 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-11, 11]);
  const captionX = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const captionY = useTransform(springY, [-0.5, 0.5], [-4, 4]);
  const sealX = useTransform(springX, [-0.5, 0.5], [12, -12]);
  const sealY = useTransform(springY, [-0.5, 0.5], [9, -9]);

  const handleHeroPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!allowInteractive || !glowRef.current) return;
    if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    glowRef.current.style.setProperty('--hero-x', `${x}px`);
    glowRef.current.style.setProperty('--hero-y', `${y}px`);
  };

  const handleCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!allowInteractive || !cardRef.current) return;
    if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / (rect.width || 1);
    const py = (e.clientY - rect.top) / (rect.height || 1);
    normX.set(Math.max(-0.5, Math.min(0.5, px - 0.5)));
    normY.set(Math.max(-0.5, Math.min(0.5, py - 0.5)));
    cardRef.current.style.setProperty('--spot-x', `${Math.round(px * 100)}%`);
    cardRef.current.style.setProperty('--spot-y', `${Math.round(py * 100)}%`);
  };

  const handleCardPointerLeave = () => {
    normX.set(0);
    normY.set(0);
    if (cardRef.current) {
      cardRef.current.style.setProperty('--spot-x', '50%');
      cardRef.current.style.setProperty('--spot-y', '45%');
    }
  };

  const headlineLines = [
    t.hero.headlineLine1,
    t.hero.headlineLine2,
    t.hero.headlineLine3,
  ];

  const animateState = reducedMotion || introReady;

  return (
    <section
      id="top"
      onPointerMove={handleHeroPointerMove}
      className="relative isolate overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-14 lg:pt-16"
    >
      <StudioAtmosphere glowRef={glowRef} />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-8">
        {/* Left: Kinetic headline, positioning & magnetic sheen CTAs */}
        <div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={animateState ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="ms-gradient-ring mb-6 inline-flex items-center gap-2.5 rounded-full bg-[var(--bg-surface)]/85 px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-sm backdrop-blur-md sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="live-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--accent-live)]" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-live)]" />
            </span>
            <span>{t.hero.availability}</span>
          </motion.div>

          <p className="mb-3 font-mono text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
            {t.hero.greeting}
          </p>

          <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
            {headlineLines.map((line, idx) => {
              const isBloomLine = idx === 2;
              return (
                <span key={line} className="block overflow-hidden pb-1.5 pt-0.5">
                  <motion.span
                    className="relative block"
                    initial={reducedMotion ? false : { y: '108%', opacity: 0 }}
                    animate={
                      animateState
                        ? { y: '0%', opacity: 1 }
                        : { y: '108%', opacity: 0 }
                    }
                    transition={{
                      duration: 0.68,
                      delay: 0.07 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {isBloomLine ? (
                      <span className="relative inline-block">
                        <span
                          aria-hidden="true"
                          className="kinetic-bloom-glow pointer-events-none absolute inset-0 select-none"
                        >
                          {line}
                        </span>
                        <span className="kinetic-bloom-base relative">
                          {line}
                        </span>
                      </span>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={animateState ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {t.hero.lead}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={animateState ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="ms-sheen-btn group inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-primary-ink)] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.85}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <span>{t.hero.ctaSecondary}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.8}>
              <a
                href={assetUrl(PROFILE.cvPaths[locale])}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <FileDown className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>{t.hero.ctaCv}</span>
              </a>
            </MagneticButton>
          </motion.div>

          {/* Grounded proof bar with 60fps count-up */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={animateState ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-6"
          >
            <div>
              <p className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                <CountUpNumber value={PROJECTS.length} active={animateState} />
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {t.hero.statProjectsLabel}
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t.hero.statFocusValue}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {t.hero.statFocusLabel}
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[var(--accent-primary)] sm:text-2xl">
                {t.hero.statModeValue}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {t.hero.statModeLabel}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: Multi-layer 3D Parallax Studio Portrait + Floating Raccoon Studio Seal */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={
            animateState
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.94, y: 18 }
          }
          transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[400px] lg:max-w-none"
          style={{ perspective: 1100 }}
        >
          <motion.div
            ref={cardRef}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            style={
              allowInteractive
                ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
                : undefined
            }
            className={`relative overflow-hidden rounded-[2rem] border shadow-[var(--shadow-card)] will-change-transform ${
              theme === 'dark'
                ? 'border-[var(--border-strong)] bg-[#0E1117]'
                : 'border-[var(--accent-navy)]/30 bg-[#121824] ring-4 ring-[var(--accent-navy)]/10'
            }`}
          >
            {/* Moving specular amber rim light driven via CSS custom props */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(circle at var(--spot-x, 50%) var(--spot-y, 45%), rgba(255,150,64,0.26) 0%, transparent 54%)',
              }}
            />

            <img
              src={assetUrl(PROFILE.portraitPath)}
              alt={`${PROFILE.fullName} — ${PROFILE.handle}`}
              className="aspect-[4/5] w-full object-cover object-top"
              loading="eager"
              decoding="async"
            />

            {/* Vignette blend in Dark Mode so studio portrait merges seamlessly */}
            {theme === 'dark' && (
              <div
                aria-hidden="true"
                className="portrait-vignette-dark pointer-events-none absolute inset-0 z-10"
              />
            )}

            {/* Foreground parallax caption strip */}
            <motion.div
              style={allowInteractive ? { x: captionX, y: captionY } : undefined}
              className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between rounded-2xl border border-white/15 bg-[#0B0E14]/82 px-4 py-3 text-[#F3EFE6] shadow-xl backdrop-blur-md"
            >
              <div>
                <p className="font-display text-sm font-bold leading-tight">
                  {t.hero.portraitCaption}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#A6B1C2]">
                  {t.hero.portraitTag}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FF9640]/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FF9640]">
                <Sparkles className="h-3 w-3" />
                Live
              </span>
            </motion.div>
          </motion.div>

          {/* Layer 2 Anchor #2: Floating Z-depth Parallax Raccoon Studio Seal */}
          <motion.div
            onMouseEnter={() => setSealHovered(true)}
            onMouseLeave={() => setSealHovered(false)}
            style={allowInteractive ? { x: sealX, y: sealY } : undefined}
            className="absolute -right-2 -top-5 z-30 flex flex-row-reverse items-center gap-2 sm:-right-5"
          >
            <div className="relative rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-surface)] p-1.5 shadow-xl transition-transform duration-200 hover:scale-105">
              <RaccoonMascot
                variant="seal"
                mood={sealHovered ? 'curious' : 'idle'}
              />
            </div>

            {sealHovered && (
              <div className="hidden max-w-[215px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] shadow-lg sm:block">
                {theme === 'dark' ? t.hero.sealTooltipDark : t.hero.sealTooltipLight}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
