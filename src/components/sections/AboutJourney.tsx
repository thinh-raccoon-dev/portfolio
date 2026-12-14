import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { CERTIFICATIONS, JOURNEY_MILESTONES } from '../../data/profile';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SpotlightCard } from '../ui/SpotlightCard';
import { FadeIn } from '../ui/FadeIn';
import { AnimatedText } from '../ui/AnimatedText';
import { ContactButton } from '../ui/ContactButton';

gsap.registerPlugin(ScrollTrigger);

export function AboutJourney() {
  const { locale, t } = useLanguage();
  const reducedMotion = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement | null>(null);
  const spinePathRef = useRef<SVGLineElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (spinePathRef.current) {
        const line = spinePathRef.current;
        const length = 600;
        gsap.fromTo(
          line,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-testid="journey-timeline"]',
              start: 'top 78%',
              end: 'bottom 60%',
              scrub: 0.6,
            },
          }
        );
      }

      const nodes = sectionRef.current?.querySelectorAll('[data-journey-node]');
      if (nodes && nodes.length > 0) {
        nodes.forEach((node) => {
          gsap.fromTo(
            node,
            { scale: 0.6, opacity: 0.35 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.45,
              ease: 'back.out(1.8)',
              scrollTrigger: {
                trigger: node,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, locale]);

  const monumentalHeading = locale === 'vi' ? 'About Me' : 'About Me';
  const animatedParagraph = `${t.about.manifesto} ${t.about.storyDetail}`;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[var(--bg-base)] pb-24 pt-12 sm:pb-32"
    >
      {/* PART 1: Full-Viewport Centered Spatial Stage with 4 Floating 3D Corner Sculptures & Character-by-Character AnimatedText */}
      <div className="relative flex min-h-screen flex-col items-center justify-center px-5 py-24 sm:px-8 md:px-10">
        {/* Top-Left 3D Sculpture: Crescent / Nocturnal Orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[2%] top-[5%] hidden w-[115px] sm:left-[3%] sm:block sm:w-[155px] md:left-[5%] md:w-[195px]"
        >
          <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
            <svg viewBox="0 0 200 200" className="h-auto w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]">
              <defs>
                <radialGradient id="ms-orb-tl" cx="32%" cy="28%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="38%" stopColor="#BBCCD7" />
                  <stop offset="78%" stopColor="#4F5663" />
                  <stop offset="100%" stopColor="#17191E" />
                </radialGradient>
                <linearGradient id="ms-ring-tl" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF9640" />
                  <stop offset="55%" stopColor="#B600A8" />
                  <stop offset="100%" stopColor="#7621B0" />
                </linearGradient>
              </defs>
              <circle cx="102" cy="102" r="56" fill="url(#ms-orb-tl)" />
              <ellipse
                cx="102"
                cy="106"
                rx="86"
                ry="26"
                fill="none"
                stroke="url(#ms-ring-tl)"
                strokeWidth="9"
                transform="rotate(-22 102 106)"
              />
            </svg>
          </FadeIn>
        </div>

        {/* Top-Right 3D Sculpture: Isometric Modular Studio Block */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[2%] top-[5%] hidden w-[115px] sm:right-[3%] sm:block sm:w-[155px] md:right-[5%] md:w-[195px]"
        >
          <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
            <svg viewBox="0 0 200 200" className="h-auto w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]">
              <defs>
                <linearGradient id="ms-cube-top" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EEF4F8" />
                  <stop offset="100%" stopColor="#9DB0BE" />
                </linearGradient>
                <linearGradient id="ms-cube-left" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#7F8A99" />
                  <stop offset="100%" stopColor="#2A2F37" />
                </linearGradient>
                <linearGradient id="ms-cube-right" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B600A8" />
                  <stop offset="100%" stopColor="#421066" />
                </linearGradient>
              </defs>
              <polygon points="100,32 162,68 100,104 38,68" fill="url(#ms-cube-top)" />
              <polygon points="38,68 100,104 100,172 38,136" fill="url(#ms-cube-left)" />
              <polygon points="162,68 100,104 100,172 162,136" fill="url(#ms-cube-right)" />
              <ellipse cx="82" cy="64" rx="13" ry="7.5" fill="#FFFFFF" fillOpacity="0.65" />
              <ellipse cx="118" cy="64" rx="13" ry="7.5" fill="#FFFFFF" fillOpacity="0.65" />
            </svg>
          </FadeIn>
        </div>

        {/* Bottom-Left 3D Sculpture: Chrome Torus Knot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[7%] left-[3%] hidden w-[105px] sm:left-[6%] sm:block sm:w-[140px] md:left-[9%] md:w-[175px]"
        >
          <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
            <svg viewBox="0 0 200 200" className="h-auto w-full drop-shadow-[0_22px_36px_rgba(0,0,0,0.65)]">
              <defs>
                <radialGradient id="ms-torus-bl" cx="36%" cy="30%" r="68%">
                  <stop offset="0%" stopColor="#FFE0C2" />
                  <stop offset="45%" stopColor="#FF9640" />
                  <stop offset="85%" stopColor="#853100" />
                  <stop offset="100%" stopColor="#260D00" />
                </radialGradient>
              </defs>
              <circle
                cx="100"
                cy="100"
                r="52"
                fill="none"
                stroke="url(#ms-torus-bl)"
                strokeWidth="30"
              />
              <circle
                cx="86"
                cy="80"
                r="48"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.24"
                strokeWidth="4"
              />
            </svg>
          </FadeIn>
        </div>

        {/* Bottom-Right 3D Sculpture: Clustered Spheres */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[7%] right-[3%] hidden w-[120px] sm:right-[6%] sm:block sm:w-[160px] md:right-[9%] md:w-[205px]"
        >
          <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
            <svg viewBox="0 0 220 200" className="h-auto w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]">
              <defs>
                <radialGradient id="ms-cluster-1" cx="30%" cy="28%" r="70%">
                  <stop offset="0%" stopColor="#F5D0FE" />
                  <stop offset="48%" stopColor="#B600A8" />
                  <stop offset="100%" stopColor="#2E073F" />
                </radialGradient>
                <radialGradient id="ms-cluster-2" cx="32%" cy="28%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="52%" stopColor="#9AA9B8" />
                  <stop offset="100%" stopColor="#1E222A" />
                </radialGradient>
              </defs>
              <circle cx="84" cy="112" r="46" fill="url(#ms-cluster-2)" />
              <circle cx="136" cy="86" r="40" fill="url(#ms-cluster-1)" />
              <circle cx="132" cy="138" r="28" fill="url(#ms-cluster-2)" />
            </svg>
          </FadeIn>
        </div>

        {/* Center Monumental Typography + Character-by-Character Scroll Opacity Reveal */}
        <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <div className="text-center">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-primary)]">
                {t.about.sectionTitle}
              </p>
              <h2
                className="hero-heading text-center font-display font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
              >
                {monumentalHeading}
              </h2>
            </div>
          </FadeIn>

          <AnimatedText
            text={animatedParagraph}
            className="max-w-[620px] text-center font-medium leading-relaxed text-[var(--text-primary)] [font-size:clamp(1rem,1.85vw,1.35rem)]"
          />

          <div className="pt-4 sm:pt-6">
            <ContactButton href="#contact" label={t.hero.ctaSecondary} />
          </div>
        </div>
      </div>

      {/* PART 2: Grounded Engineering Journey & Verified Certifications */}
      <div className="mx-auto mt-10 max-w-6xl px-5 sm:px-8 md:px-10">
        <div className="grid gap-12 border-t border-[var(--border-subtle)] pt-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              {t.about.journeyHeading}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {t.about.storyLead}
            </h3>

            <SpotlightCard className="mt-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)]">
              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-[var(--accent-primary)]" />
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    {t.about.certificatesHeading}
                  </h4>
                </div>
                <ul className="mt-4 space-y-3.5">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.id}
                      className="border-l-2 border-[var(--accent-primary)]/60 pl-3.5 text-xs sm:text-sm"
                    >
                      <p className="font-semibold text-[var(--text-primary)]">
                        {cert.title[locale]}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {cert.issuer[locale]} · {cert.issuedDate[locale]}
                        {cert.credentialId ? (
                          <span className="ml-1.5 font-mono text-[11px] text-[var(--accent-primary)]">
                            ({cert.credentialId})
                          </span>
                        ) : null}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </div>

          {/* Self-drawing SVG timeline spine */}
          <div
            data-testid="journey-timeline"
            className="relative pl-10 sm:pl-12"
          >
            <svg
              data-testid="journey-svg-spine"
              aria-hidden="true"
              viewBox="0 0 24 600"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-3 left-2.5 top-3 h-[calc(100%-24px)] w-6"
            >
              <line
                x1="12"
                y1="0"
                x2="12"
                y2="600"
                stroke="var(--border-strong)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <line
                ref={spinePathRef}
                x1="12"
                y1="0"
                x2="12"
                y2="600"
                stroke="var(--accent-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <ol className="space-y-5">
              {JOURNEY_MILESTONES.map((milestone, idx) => (
                <SpotlightCard
                  key={milestone.id}
                  as="li"
                  className="relative rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-6"
                >
                  <span
                    data-journey-node
                    aria-hidden="true"
                    className="absolute -left-[35px] top-6 z-20 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-base)] sm:-left-[43px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                  </span>

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                        {String(idx + 1).padStart(2, '0')} · {milestone.period[locale]}
                      </span>
                      <span className="text-xs font-medium text-[var(--text-secondary)]">
                        {milestone.subtitle[locale]}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                      {milestone.title[locale]}
                    </h3>

                    <p className="mt-2 text-sm font-light leading-relaxed text-[var(--text-secondary)]">
                      {milestone.detail[locale]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {milestone.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
