import { useState } from 'react';
import { ArrowDownRight, FileDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { assetUrl } from '../../lib/assets';
import { RaccoonMascot } from '../mascot/RaccoonMascot';
import { FadeIn } from '../ui/FadeIn';
import { Magnet } from '../ui/Magnet';
import { ContactButton } from '../ui/ContactButton';

export interface HeroProps {
  introReady?: boolean;
}

export function Hero(_props: HeroProps) {
  const { locale, t } = useLanguage();
  const { theme } = useTheme();
  const [sealHovered, setSealHovered] = useState(false);

  const heroTitle = locale === 'vi' ? 'Hi, i’m thịnh' : 'Hi, i’m thinh';
  const tagline =
    locale === 'vi'
      ? `creative full-stack developer kiến tạo web 3d & chuyển động 60fps khó quên — ${PROJECTS.length} dự án live`
      : `a creative full-stack developer driven by crafting striking 3d & 60fps web projects — ${PROJECTS.length} live apps`;

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[calc(100vh-80px)] w-full flex-col justify-between overflow-x-clip px-6 pt-2 md:px-10"
    >
      {/* Subtle center stage glow behind portrait */}
      <div
        data-testid="studio-atmosphere"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute bottom-0 left-1/2 h-[520px] w-[680px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(circle, rgba(118, 33, 176, 0.32) 0%, rgba(255, 150, 64, 0.14) 48%, transparent 72%)'
                : 'radial-gradient(circle, rgba(166, 68, 0, 0.18) 0%, rgba(24, 48, 89, 0.12) 52%, transparent 74%)',
          }}
        />
      </div>

      {/* Massive Edge-to-Edge Poster Display Heading */}
      <div className="relative z-0 w-full overflow-hidden pb-3">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading mt-3 w-full select-none whitespace-nowrap pb-3 text-center font-display text-[13vw] font-black uppercase leading-[0.96] tracking-tight sm:mt-1 sm:text-[13.8vw] md:-mt-2 md:text-[14.4vw] lg:text-[14.8vw]">
            {heroTitle}
          </h1>
        </FadeIn>
      </div>

      {/* Centered Magnetic Studio Portrait emerging from the bottom floor */}
      <div className="relative z-10 mx-auto my-4 w-[270px] sm:absolute sm:bottom-0 sm:left-1/2 sm:my-0 sm:w-[355px] sm:-translate-x-1/2 md:w-[430px] lg:w-[495px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <div className="relative">
              <div
                className={`relative overflow-hidden rounded-t-[220px] border-x border-t shadow-[0_-20px_70px_rgba(0,0,0,0.65)] ${
                  theme === 'dark'
                    ? 'border-[#D7E2EA]/20 bg-[#0C0C0C]'
                    : 'border-[#121824]/20 bg-[#121824]'
                }`}
              >
                <img
                  src={assetUrl(PROFILE.portraitPath)}
                  alt={`${PROFILE.fullName} — ${PROFILE.handle}`}
                  className="aspect-[4/4.7] w-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
                {/* Seamless floor vignette blend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                  style={{
                    background:
                      theme === 'dark'
                        ? 'linear-gradient(to top, #0C0C0C 6%, rgba(12,12,12,0.55) 48%, transparent 100%)'
                        : 'linear-gradient(to top, rgba(18,24,36,0.92) 0%, transparent 100%)',
                  }}
                />
              </div>

              {/* Interactive Raccoon Studio Seal badge */}
              <div
                onMouseEnter={() => setSealHovered(true)}
                onMouseLeave={() => setSealHovered(false)}
                className="absolute -right-2 top-6 z-30 flex flex-row-reverse items-center gap-2 sm:-right-6 sm:top-10"
              >
                <div className="relative rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-surface)] p-1.5 shadow-2xl transition-transform duration-200 hover:scale-105">
                  <RaccoonMascot
                    variant="seal"
                    mood={sealHovered ? 'curious' : 'idle'}
                  />
                </div>
                {sealHovered && (
                  <div className="hidden max-w-[210px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] shadow-lg lg:block">
                    {theme === 'dark'
                      ? t.hero.sealTooltipDark
                      : t.hero.sealTooltipLight}
                  </div>
                )}
              </div>
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Split Bar: Left editorial statement + quick actions | Right Jewel ContactButton */}
      <div className="relative z-20 flex flex-col items-start justify-between gap-6 pb-7 sm:flex-row sm:items-end sm:pb-9 md:pb-11">
        <FadeIn delay={0.35} y={20}>
          <div className="max-w-[280px] sm:max-w-[260px] md:max-w-[320px]">
            <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--accent-live)]">
              <span className="relative flex h-2 w-2">
                <span className="live-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--accent-live)]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-live)]" />
              </span>
              <span>{t.hero.availability}</span>
            </div>

            <p
              className="font-light uppercase leading-snug tracking-wide text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(0.78rem, 1.25vw, 1.28rem)' }}
            >
              {tagline}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/85 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[var(--text-primary)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={assetUrl(PROFILE.cvPaths[locale])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
              >
                <FileDown className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                <span>{t.hero.ctaCv}</span>
              </a>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton href="#contact" label={t.hero.ctaSecondary} />
        </FadeIn>
      </div>
    </section>
  );
}
