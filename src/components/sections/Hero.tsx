import { useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, FileDown, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { assetUrl } from '../../lib/assets';
import { useCoarsePointer, useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { NocturnalCanvas } from '../mascot/NocturnalCanvas';
import { RaccoonMascot } from '../mascot/RaccoonMascot';

export function Hero() {
  const { locale, t } = useLanguage();
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPref();
  const coarsePointer = useCoarsePointer();

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 45 });
  const [sealHovered, setSealHovered] = useState(false);

  const allowTilt = !reducedMotion && !coarsePointer;

  const handleCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!allowTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 13,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handleCardPointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 45 });
  };

  const headlineLines = [
    t.hero.headlineLine1,
    t.hero.headlineLine2,
    t.hero.headlineLine3,
  ];

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-14 lg:pt-16"
    >
      <NocturnalCanvas />

      {/* Subtle studio ambient radial glow tied to palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 z-0 h-[520px] w-[520px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(43,76,126,0.55) 0%, rgba(255,150,64,0.16) 48%, transparent 72%)'
              : 'radial-gradient(circle, rgba(217,107,22,0.22) 0%, rgba(24,48,89,0.14) 52%, transparent 74%)',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-8">
        {/* Left: Kinetic headline, positioning & dual CTA */}
        <div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-sm sm:text-sm"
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
            {headlineLines.map((line, idx) => (
              <span key={line} className="block overflow-hidden pb-1 pt-0.5">
                <motion.span
                  className="block"
                  initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {t.hero.lead}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-primary-ink)] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <span>{t.hero.ctaSecondary}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={assetUrl(PROFILE.cvPaths[locale])}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <FileDown className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>{t.hero.ctaCv}</span>
            </a>
          </motion.div>

          {/* Grounded proof bar */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.54 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-6"
          >
            <div>
              <p className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {PROJECTS.length}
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

        {/* Right: Layer 1 Studio Portrait + Layer 2 Interactive Raccoon Studio Seal */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[400px] lg:max-w-none"
          style={{ perspective: 1000 }}
        >
          <div
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            style={{
              transform: allowTilt
                ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
                : undefined,
              transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={`relative overflow-hidden rounded-[2rem] border shadow-[var(--shadow-card)] ${
              theme === 'dark'
                ? 'border-[var(--border-strong)] bg-[#0E1117]'
                : 'border-[var(--accent-navy)]/30 bg-[#121824] ring-4 ring-[var(--accent-navy)]/10'
            }`}
          >
            {/* Moving specular amber rim light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,150,64,0.22) 0%, transparent 52%)`,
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

            {/* Tailored caption strip at bottom of frame */}
            <div className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between rounded-2xl border border-white/15 bg-[#0B0E14]/80 px-4 py-3 text-[#F3EFE6] backdrop-blur-md">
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
            </div>
          </div>

          {/* Layer 2 Anchor #2: Interactive 76x76 Raccoon Studio Seal */}
          <div
            onMouseEnter={() => setSealHovered(true)}
            onMouseLeave={() => setSealHovered(false)}
            className="absolute -right-2 -top-5 z-30 flex flex-row-reverse items-center gap-2 sm:-right-5"
          >
            <div className="relative rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-surface)] p-1.5 shadow-xl">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
