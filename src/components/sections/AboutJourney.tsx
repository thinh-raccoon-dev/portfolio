import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { CERTIFICATIONS, JOURNEY_MILESTONES } from '../../data/profile';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SpotlightCard } from '../ui/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export function AboutJourney() {
  const { locale, t } = useLanguage();
  const reducedMotion = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement | null>(null);
  const manifestoRef = useRef<HTMLParagraphElement | null>(null);
  const spinePathRef = useRef<SVGLineElement | null>(null);

  const words = t.about.manifesto.split(' ');

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const wordSpans = manifestoRef.current?.querySelectorAll('[data-scrub-word]');
      if (wordSpans && wordSpans.length > 0) {
        gsap.fromTo(
          wordSpans,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: 'top 82%',
              end: 'bottom 48%',
              scrub: 0.5,
            },
          }
        );
      }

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
      const cards = sectionRef.current?.querySelectorAll('[data-journey-card]');
      if (cards && cards.length > 0) {
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 18, opacity: 0.45 },
            {
              y: 0,
              opacity: 1,
              duration: 0.52,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, locale]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t.about.sectionTitle}
          </h2>
          <p className="font-mono text-xs text-[var(--text-secondary)]">
            {t.about.journeyHeading}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left: Scroll-scrubbed word illumination manifesto */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p
              ref={manifestoRef}
              className="font-display text-2xl font-semibold leading-[1.35] tracking-tight text-[var(--text-primary)] sm:text-[1.75rem]"
            >
              {words.map((word, index) => (
                <span
                  key={`${locale}-${index}`}
                  data-scrub-word
                  className="inline-block"
                  style={{ opacity: reducedMotion ? 1 : undefined }}
                >
                  {word}
                  {index < words.length - 1 ? '\u00A0' : ''}
                </span>
              ))}
            </p>

            <SpotlightCard className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)]">
              <div className="relative z-10">
                <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {t.about.storyLead}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {t.about.storyDetail}
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-[var(--border-strong)]">
              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-[var(--accent-primary)]" />
                  <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {t.about.certificatesHeading}
                  </h3>
                </div>
                <ul className="mt-3.5 space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.id}
                      className="border-l-2 border-[var(--accent-primary)]/50 pl-3 text-xs sm:text-sm"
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

          {/* Right: Self-drawing SVG timeline spine */}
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

            <ol className="space-y-6">
              {JOURNEY_MILESTONES.map((milestone, idx) => (
                <SpotlightCard
                  key={milestone.id}
                  as="li"
                  data-journey-card
                  className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-6"
                >
                  {/* Milestone dot sitting directly on SVG spine (never clipped by SpotlightCard!) */}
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

                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {milestone.detail[locale]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {milestone.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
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
