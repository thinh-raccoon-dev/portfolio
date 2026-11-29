import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight, ExternalLink, Eye, Github } from 'lucide-react';
import type { ProjectFilterTab, ProjectItem } from '../../types/portfolio';
import { PROJECTS } from '../../data/projects';
import { filterIndexProjects } from '../../lib/projects';
import { assetUrl } from '../../lib/assets';
import { useLanguage } from '../../context/LanguageContext';
import { useCoarsePointer, useReducedMotionPref } from '../../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

const FILTER_TABS: ProjectFilterTab[] = [
  'more',
  'all',
  'creative',
  'fullstack',
  'media-edtech',
];

export interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const { locale, t } = useLanguage();
  const reducedMotion = useReducedMotionPref();
  const coarsePointer = useCoarsePointer();

  const flagshipProjects = useMemo(
    () => PROJECTS.filter((p) => p.tier === 'flagship'),
    []
  );

  const [activeTab, setActiveTab] = useState<ProjectFilterTab>('more');
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);

  const deckRef = useRef<HTMLDivElement | null>(null);
  const indexContainerRef = useRef<HTMLDivElement | null>(null);

  const filteredIndex = useMemo(
    () => filterIndexProjects(PROJECTS, activeTab),
    [activeTab]
  );

  // Physics spring for desktop hover-following preview card in Tier 2
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.6 });
  const previewY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.6 });

  const enableFloatingPreview = !reducedMotion && !coarsePointer;

  // GSAP ScrollTrigger depth layering strictly for Tier 1 (unfiltered 4-card Flagship deck) on desktop
  useEffect(() => {
    if (reducedMotion || !deckRef.current) return;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        '[data-flagship-layer]',
        deckRef.current
      );
      cards.forEach((card, index) => {
        const nextCard = cards[index + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.94,
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 78%',
            end: 'top 24%',
            scrub: 0.4,
          },
        });
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const handleIndexMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!enableFloatingPreview || !indexContainerRef.current) return;
    const rect = indexContainerRef.current.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left + 28, 24), rect.width - 330);
    const y = e.clientY - rect.top - 105;
    rawX.set(x);
    rawY.set(y);
  };

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.6rem]">
            {t.projects.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {t.projects.sectionSubtitle}
          </p>
        </div>

        {/* TIER 1: Unfiltered 4-Card Flagship Stacked Depth Deck */}
        <div className="mt-14">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t.projects.flagshipHeading}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {t.projects.flagshipHint}
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--accent-primary)]">
              01 — 04 Flagship
            </span>
          </div>

          <div
            ref={deckRef}
            data-testid="flagship-deck"
            className="space-y-8 lg:space-y-12"
          >
            {flagshipProjects.map((project, idx) => (
              <article
                key={project.id}
                data-testid={`flagship-card-${project.id}`}
                data-flagship-layer
                style={{
                  top: `calc(5.25rem + ${idx * 16}px)`,
                }}
                className="group overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-colors duration-300 hover:border-[var(--border-strong)] lg:sticky"
              >
                {/* Thin bespoke project accent rail */}
                <div
                  aria-hidden="true"
                  className="h-1 w-full"
                  style={{ backgroundColor: project.accentHex }}
                />

                <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-9 lg:p-8">
                  {/* Live screenshot browser stage */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="group/img relative block w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-left focus-visible:outline-none"
                    aria-label={`${t.projects.inspectDetail}: ${project.title}`}
                  >
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/80 px-3.5 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                      </div>
                      <span className="max-w-[220px] truncate font-mono text-[11px] text-[var(--text-secondary)]">
                        {project.liveUrl.replace(/^https?:\/\//, '')}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[var(--accent-live)]">
                        ● Live
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={assetUrl(project.screenshotPath)}
                        alt={project.title}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.04]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B0E14]/80 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/img:opacity-100">
                        <Eye className="h-3.5 w-3.5" />
                        {t.projects.inspectDetail}
                      </span>
                    </div>
                  </button>

                  {/* Project narrative & controls */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                          {String(idx + 1).padStart(2, '0')} / 04
                        </span>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                          {project.deployHost} · {project.year}
                        </span>
                      </div>

                      <h4 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                        {project.title}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[var(--accent-primary)]">
                        {project.subtitle[locale]}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.summary[locale]}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-primary-ink)] transition-transform hover:-translate-y-0.5 sm:text-sm"
                      >
                        <span>{t.projects.openLive}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] sm:text-sm"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>{t.projects.viewCode}</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 rounded-full px-3.5 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] sm:text-sm"
                      >
                        <span>{t.projects.inspectDetail}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* TIER 2: Interactive Deployed Index with Filter Bar & Cursor-Following Preview */}
        <div className="mt-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t.projects.indexHeading}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                {t.projects.indexHint}
              </p>
            </div>

            {/* Spring-morphing filter pill tabs */}
            <div
              role="tablist"
              aria-label={t.projects.indexHeading}
              className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeTab === tab;
                const count = filterIndexProjects(PROJECTS, tab).length;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTab(tab);
                      setHoveredProject(null);
                    }}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isSelected
                        ? 'text-[var(--accent-primary-ink)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={
                          reducedMotion
                            ? { duration: 0.01 }
                            : { type: 'spring', stiffness: 360, damping: 28 }
                        }
                        className="absolute inset-0 z-0 rounded-xl bg-[var(--accent-primary)]"
                      />
                    )}
                    <span className="relative z-10">
                      {t.projects.tabs[tab]}{' '}
                      <span className="font-mono text-[11px] opacity-80">
                        ({count})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={indexContainerRef}
            data-testid="deployed-index"
            onMouseMove={handleIndexMouseMove}
            onMouseLeave={() => setHoveredProject(null)}
            className="relative mt-8 overflow-visible rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          >
            {/* Floating spring-physics hover preview card (Desktop fine pointer only) */}
            {enableFloatingPreview && (
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.18 }}
                    style={{ x: previewX, y: previewY }}
                    className="pointer-events-none absolute left-0 top-0 z-30 hidden w-[300px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-base)] shadow-2xl lg:block"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={assetUrl(hoveredProject.screenshotPath)}
                        alt=""
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                      <span className="font-display font-semibold text-[var(--text-primary)]">
                        {hoveredProject.title}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                        {hoveredProject.deployHost}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}

            <div className="divide-y divide-[var(--border-subtle)]">
              {filteredIndex.map((project, idx) => (
                <div
                  key={project.id}
                  data-testid={`index-row-${project.id}`}
                  onMouseEnter={() => enableFloatingPreview && setHoveredProject(project)}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="group flex cursor-pointer flex-col gap-4 p-5 transition-colors duration-200 hover:bg-[var(--bg-elevated)]/70 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6"
                >
                  <div className="flex items-start gap-4 sm:items-center">
                    {/* Mobile & tablet compact live thumbnail */}
                    <div className="h-14 w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:hidden">
                      <img
                        src={assetUrl(project.screenshotPath)}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <span className="hidden font-mono text-xs font-semibold text-[var(--text-muted)] lg:inline">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-xl">
                          {project.title}
                        </h4>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: project.accentHex }}
                        />
                      </div>
                      <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                        {project.subtitle[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[var(--bg-base)]/75 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${t.projects.openLive}: ${project.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-all hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-primary-ink)]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${t.projects.viewCode}: ${project.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
