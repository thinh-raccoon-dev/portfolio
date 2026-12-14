import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import type { ServiceIntentId } from '../../types/portfolio';
import { SERVICES, WORKFLOW_STEPS } from '../../data/services';
import { PROJECTS } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SpotlightCard } from '../ui/SpotlightCard';

export interface ServicesWorkflowProps {
  onBookService: (intent: ServiceIntentId) => void;
}

export function ServicesWorkflow({ onBookService }: ServicesWorkflowProps) {
  const { locale, t } = useLanguage();
  const reducedMotion = useReducedMotionPref();
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const projectNames = useMemo(
    () => new Map(PROJECTS.map((p) => [p.id, p.title])),
    []
  );

  const activeStep = WORKFLOW_STEPS[activeStepIdx];

  return (
    <section
      id="services"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t.services.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {t.services.sectionSubtitle}
          </p>
        </div>

        {/* 3 Freelance Offering Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: reducedMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex"
            >
              <SpotlightCard className="flex w-full flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-primary)]/60 sm:p-7">
                <div className="relative z-10">
                  <span className="inline-flex rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                    {service.badge[locale]}
                  </span>

                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                    {service.title[locale]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.summary[locale]}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                    {service.deliverables[locale].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-live)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 border-t border-[var(--border-subtle)] pt-5">
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    {t.services.proofLabel}:{' '}
                    <span className="text-[var(--text-secondary)]">
                      {service.proofProjectIds
                        .map((id) => projectNames.get(id))
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  </p>

                  <button
                    type="button"
                    onClick={() => onBookService(service.intent)}
                    className="ms-sheen-btn group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-primary-ink)]"
                  >
                    <span>{t.services.bookCta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Interactive 4-Step Collaboration Stepper */}
        <SpotlightCard className="mt-14 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="relative z-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t.services.workflowHeading}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {t.services.workflowSubtitle}
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--accent-primary)]">
              {activeStep.number} / 04
            </span>
          </div>

          <div
            role="tablist"
            aria-label={t.services.workflowHeading}
            className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {WORKFLOW_STEPS.map((step, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={step.number}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`relative rounded-2xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--bg-elevated)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-base)]/50 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className="block font-mono text-xs font-bold text-[var(--accent-primary)]">
                    {step.number}
                  </span>
                  <span className="mt-1 block font-display text-sm font-semibold text-[var(--text-primary)]">
                    {step.title[locale]}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="workflow-step-indicator"
                      transition={
                        reducedMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 28 }
                      }
                      className="absolute bottom-0 left-3 right-3 h-1 rounded-t-full bg-[var(--accent-primary)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-6 min-h-[120px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-5 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.number}
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, clipPath: 'inset(0 18% 0 0)', x: 12 }
                }
                animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', x: 0 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, clipPath: 'inset(0 0 0 18%)', x: -12 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {activeStep.number}. {activeStep.title[locale]}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {activeStep.summary[locale]}
                </p>
                <p className="mt-3 font-mono text-xs font-medium text-[var(--accent-live)]">
                  {activeStep.deliverable[locale]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
