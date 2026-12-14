import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Layers, Sparkles, X } from 'lucide-react';
import type { ProjectItem, SkillItem } from '../../types/portfolio';
import { SKILL_GROUPS } from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SpotlightCard } from '../ui/SpotlightCard';

export interface SkillsWorkbenchProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SkillsWorkbench({ onSelectProject }: SkillsWorkbenchProps) {
  const { locale, t } = useLanguage();
  const reducedMotion = useReducedMotionPref();
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const projectById = useMemo(
    () => new Map(PROJECTS.map((p) => [p.id, p])),
    []
  );

  const matchedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return selectedSkill.projectIds
      .map((id) => projectById.get(id))
      .filter((p): p is ProjectItem => Boolean(p));
  }, [selectedSkill, projectById]);

  const toggleSkill = (skill: SkillItem) => {
    setSelectedSkill((prev) => (prev?.name === skill.name ? null : skill));
  };

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              className="hero-heading font-display font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.6rem, 8vw, 108px)' }}
            >
              {locale === 'vi' ? 'Skills' : 'Skills'}
            </h2>
            <p className="mt-3 text-base font-light leading-relaxed text-[var(--text-secondary)]">
              {t.skills.sectionSubtitle}
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--accent-primary)]">
            <Sparkles className="h-3.5 w-3.5" />
            {t.skills.interactiveHint}
          </span>
        </div>

        {/* 4 Skill Pillars */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: reducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)]">
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                        {group.title[locale]}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {group.description[locale]}
                      </p>
                    </div>
                    <Layers className="h-5 w-5 shrink-0 text-[var(--accent-navy)]" />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const isActive = selectedSkill?.name === skill.name;
                      return (
                        <motion.button
                          key={skill.name}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => toggleSkill(skill)}
                          whileHover={reducedMotion ? undefined : { y: -2, scale: 1.03 }}
                          whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            isActive
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] shadow-md'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                          }`}
                        >
                          <span>{skill.name}</span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                              isActive
                                ? 'bg-black/15 text-[var(--accent-primary-ink)]'
                                : 'bg-[var(--bg-base)]/80 text-[var(--text-secondary)]'
                            }`}
                          >
                            {skill.projectIds.length}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Live Cross-Linked Proof Strip */}
        <div
          data-testid="skill-proof-strip"
          className="mt-6 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/70 p-5 sm:p-6"
        >
          <AnimatePresence mode="wait">
            {selectedSkill ? (
              <motion.div
                key={selectedSkill.name}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {t.skills.proofPrefix}{' '}
                    <span className="rounded-md bg-[var(--accent-primary-soft)] px-2 py-0.5 font-mono font-semibold text-[var(--accent-primary)]">
                      {selectedSkill.name}
                    </span>{' '}
                    <span className="text-xs text-[var(--text-secondary)]">
                      — {t.skills.openProjectHint}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-3 w-3" />
                    {t.skills.clearSelection}
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {matchedProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group inline-flex items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-left text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: project.accentHex }}
                      />
                      <span>{project.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]" />
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.p
                key="empty-skill"
                initial={{ opacity: 0.8 }}
                animate={{ opacity: 1 }}
                className="text-sm text-[var(--text-secondary)]"
              >
                {t.skills.emptySelectionHint}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
