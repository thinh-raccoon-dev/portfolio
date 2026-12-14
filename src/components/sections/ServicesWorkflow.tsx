import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { ServiceIntentId } from '../../types/portfolio';
import { SERVICES, WORKFLOW_STEPS } from '../../data/services';
import { PROJECTS } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { FadeIn } from '../ui/FadeIn';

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
  const monumentalHeading = locale === 'vi' ? 'Services' : 'Services';

  return (
    <section
      id="services"
      className="relative rounded-t-[40px] bg-[#FFFFFF] px-5 pb-32 pt-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:pb-40 sm:pt-24 md:rounded-t-[60px] md:px-10 md:pb-48 md:pt-32"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn delay={0} y={40}>
          <div className="mb-14 text-center sm:mb-20 md:mb-24">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0C0C0C]/55">
              {t.services.sectionTitle}
            </p>
            <h2
              className="text-center font-display font-black uppercase leading-none tracking-tight text-[#0C0C0C]"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              {monumentalHeading}
            </h2>
          </div>
        </FadeIn>

        {/* Monumental Editorial Numbered Rows on Pure White Sheet */}
        <div className="border-t border-[#0C0C0C]/15">
          {SERVICES.map((service, idx) => (
            <FadeIn key={service.id} delay={idx * 0.1} y={24}>
              <div className="flex flex-col gap-6 border-b border-[#0C0C0C]/15 py-8 sm:flex-row sm:items-start sm:justify-between sm:gap-10 sm:py-10 md:py-12">
                <div className="flex items-baseline justify-between sm:block sm:w-[210px] sm:shrink-0">
                  <span
                    className="font-display font-black leading-[0.86] tracking-tight text-[#0C0C0C]"
                    style={{ fontSize: 'clamp(3.2rem, 10vw, 136px)' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="rounded-full border border-[#0C0C0C]/20 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0C0C0C]/75 sm:mt-3 sm:inline-block">
                    {service.badge[locale]}
                  </span>
                </div>

                <div className="flex-1">
                  <h3
                    className="font-display font-medium uppercase leading-tight tracking-tight text-[#0C0C0C]"
                    style={{ fontSize: 'clamp(1.2rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.title[locale]}
                  </h3>

                  <p
                    className="mt-3 max-w-2xl font-light leading-relaxed text-[#0C0C0C]/65"
                    style={{ fontSize: 'clamp(0.92rem, 1.55vw, 1.22rem)' }}
                  >
                    {service.summary[locale]}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.deliverables[locale].map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-[#0C0C0C]/[0.05] px-3.5 py-1.5 text-xs font-normal text-[#0C0C0C]/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <p className="font-mono text-xs text-[#0C0C0C]/55">
                      {t.services.proofLabel}:{' '}
                      <span className="font-semibold text-[#0C0C0C]/85">
                        {service.proofProjectIds
                          .map((id) => projectNames.get(id))
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => onBookService(service.intent)}
                      className="group inline-flex items-center gap-2 rounded-full border-2 border-[#0C0C0C] bg-[#0C0C0C] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-transparent hover:text-[#0C0C0C] sm:text-sm"
                    >
                      <span>{t.services.bookCta}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* 4-Step Collaboration Stepper styled in crisp monochrome on the White Sheet */}
        <div className="mt-16 rounded-[36px] border border-[#0C0C0C]/15 bg-[#F5F5F7] p-6 sm:p-8 md:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#0C0C0C] sm:text-2xl">
                {t.services.workflowHeading}
              </h3>
              <p className="mt-1 text-sm font-light text-[#0C0C0C]/65">
                {t.services.workflowSubtitle}
              </p>
            </div>
            <span className="font-mono text-xs font-bold text-[#0C0C0C]">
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
                      ? 'border-[#0C0C0C] bg-[#0C0C0C] text-white'
                      : 'border-[#0C0C0C]/15 bg-white text-[#0C0C0C] hover:border-[#0C0C0C]/40'
                  }`}
                >
                  <span
                    className={`block font-mono text-xs font-bold ${
                      isSelected ? 'text-[#FF9640]' : 'text-[#0C0C0C]/55'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="mt-1 block font-display text-sm font-semibold">
                    {step.title[locale]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 min-h-[115px] overflow-hidden rounded-2xl border border-[#0C0C0C]/10 bg-white p-5 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.number}
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, clipPath: 'inset(0 16% 0 0)', x: 10 }
                }
                animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', x: 0 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, clipPath: 'inset(0 0 0 16%)', x: -10 }
                }
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="font-display text-lg font-bold text-[#0C0C0C]">
                  {activeStep.number}. {activeStep.title[locale]}
                </h4>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#0C0C0C]/75 sm:text-base">
                  {activeStep.summary[locale]}
                </p>
                <p className="mt-3 font-mono text-xs font-semibold text-[#046C4E]">
                  {activeStep.deliverable[locale]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
