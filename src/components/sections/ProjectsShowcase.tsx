import {
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight, ExternalLink, Eye, Github } from 'lucide-react';
import type { ProjectFilterTab, ProjectItem } from '../../types/portfolio';
import { PROJECTS } from '../../data/projects';
import { filterIndexProjects } from '../../lib/projects';
import { assetUrl } from '../../lib/assets';
import { useLanguage } from '../../context/LanguageContext';
import { useCoarsePointer, useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { LiveProjectButton } from '../ui/LiveProjectButton';
import { FadeIn } from '../ui/FadeIn';

const FILTER_TABS: ProjectFilterTab[] = [
  'more',
  'all',
  'creative',
  'fullstack',
  'media-edtech',
];

interface StickyBentoCardProps {
  project: ProjectItem;
  idx: number;
  totalCards: number;
  progress: MotionValue<number>;
  locale: 'vi' | 'en';
  openLiveLabel: string;
  viewCodeLabel: string;
  inspectLabel: string;
  reducedMotion: boolean;
  onSelect: () => void;
}

function StickyBentoCard({
  project,
  idx,
  totalCards,
  progress,
  locale,
  openLiveLabel,
  viewCodeLabel,
  inspectLabel,
  reducedMotion,
  onSelect,
}: StickyBentoCardProps) {
  const targetScale = 1 - (totalCards - 1 - idx) * 0.032;
  const rangeStart = Math.min(idx * 0.22, 0.85);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      style={{ top: `calc(5.25rem + ${idx * 26}px)` }}
      className="sticky"
    >
      <motion.article
        data-testid={`flagship-card-${project.id}`}
        style={reducedMotion ? undefined : { scale, transformOrigin: 'top center' }}
        className="overflow-hidden rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 text-[#D7E2EA] shadow-[0_-24px_72px_rgba(0,0,0,0.88)] will-change-transform sm:rounded-[48px] sm:p-7 md:rounded-[60px] md:p-9"
      >
        {/* Top Row: Giant Number + Category/Title + LiveProjectButton */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
            <span
              className="font-display font-black leading-[0.84] tracking-tight text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 7.5vw, 112px)' }}
            >
              {String(idx + 1).padStart(2, '0')}
            </span>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: project.accentHex }}
                />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/65">
                  {project.deployHost} · {project.year}
                </span>
              </div>
              <h4 className="mt-1 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
                {project.title}
              </h4>
              <p className="mt-0.5 text-sm font-light text-[#D7E2EA]/75 sm:text-base">
                {project.subtitle[locale]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LiveProjectButton href={project.liveUrl} label={openLiveLabel} />
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/35 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 sm:py-3.5 sm:text-sm"
              >
                <Github className="h-4 w-4" />
                <span>{viewCodeLabel}</span>
              </a>
            )}
          </div>
        </div>

        {/* Bottom Row: Asymmetric 2-Column Bento Visual Grid (40% 2 stacked cells + 60% 1 tall image) */}
        <div className="mt-6 grid gap-4 lg:grid-cols-[0.4fr_0.6fr] lg:gap-5">
          {/* Left Column (40%): 2 Stacked Heavy-Radius Bento Tiles */}
          <div className="flex flex-col gap-4 lg:gap-5">
            {/* Left Top Tile: Zoomed Detail Crop + Tech Stack Overlay */}
            <div
              style={{ height: 'clamp(130px, 15vw, 210px)' }}
              className="relative overflow-hidden rounded-[28px] border border-[#D7E2EA]/20 bg-[#15161A] sm:rounded-[38px] md:rounded-[46px]"
            >
              <img
                src={assetUrl(project.screenshotPath)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-[1.35] object-cover object-left-top opacity-45 blur-[1px]"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0C0C0C]/80 via-[#0C0C0C]/55 to-transparent p-5 sm:p-6 flex flex-col justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D7E2EA]/70">
                  Architecture &amp; Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/75 px-3 py-1 font-mono text-[11px] font-medium text-[#D7E2EA] backdrop-blur-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Left Bottom Tile: Editorial Summary & Inspect Modal Trigger */}
            <div
              style={{ minHeight: 'clamp(155px, 20vw, 290px)' }}
              className="flex flex-1 flex-col justify-between rounded-[28px] border border-[#D7E2EA]/20 bg-[#141519] p-5 sm:rounded-[38px] sm:p-6 md:rounded-[46px] md:p-7"
            >
              <p className="text-sm font-light leading-relaxed text-[#D7E2EA]/85 sm:text-[15px]">
                {project.summary[locale]}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[#D7E2EA]/12 pt-3.5">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#34D399]">
                  ● {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </span>
                <button
                  type="button"
                  onClick={onSelect}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF9640] transition-transform hover:translate-x-0.5"
                >
                  <span>{inspectLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column (60%): Tall Hero Live Screenshot with Heavy Rounded Corners */}
          <button
            type="button"
            onClick={onSelect}
            aria-label={`${inspectLabel}: ${project.title}`}
            className="group/img relative block min-h-[250px] w-full overflow-hidden rounded-[28px] border border-[#D7E2EA]/25 bg-[#15161A] text-left sm:min-h-[340px] sm:rounded-[42px] md:rounded-[52px] lg:h-full"
          >
            <img
              src={assetUrl(project.screenshotPath)}
              alt={project.title}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-[1.04]"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0C0C0C]/85 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white backdrop-blur-md transition-transform duration-200 group-hover/img:scale-105">
              <Eye className="h-3.5 w-3.5 text-[#FF9640]" />
              <span>{inspectLabel}</span>
            </span>
          </button>
        </div>
      </motion.article>
    </div>
  );
}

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
  const lastMouseXRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  });

  const filteredIndex = useMemo(
    () => filterIndexProjects(PROJECTS, activeTab),
    [activeTab]
  );

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.6 });
  const previewY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.6 });
  const previewRotate = useSpring(rawRotate, { stiffness: 180, damping: 20, mass: 0.5 });

  const enableDesktopMotion = !reducedMotion && !coarsePointer;

  const handleIndexMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!enableDesktopMotion || !indexContainerRef.current) return;
    const rect = indexContainerRef.current.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left + 28, 24), rect.width - 330);
    const y = e.clientY - rect.top - 105;

    if (lastMouseXRef.current !== null) {
      const dx = e.clientX - lastMouseXRef.current;
      rawRotate.set(Math.max(-5.5, Math.min(5.5, dx * 0.22)));
    }
    lastMouseXRef.current = e.clientX;

    rawX.set(x);
    rawY.set(y);
  };

  const handleIndexMouseLeave = () => {
    setHoveredProject(null);
    lastMouseXRef.current = null;
    rawRotate.set(0);
  };

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 text-[#D7E2EA] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Monumental Gradient Heading */}
        <FadeIn delay={0} y={40}>
          <div className="mb-14 text-center sm:mb-20">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.24em] text-[#FF9640]">
              01 — 04 Flagship · {PROJECTS.length} Live Deployments
            </p>
            <h2
              className="hero-heading-dark-fixed text-center font-display font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              Project
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-relaxed text-[#D7E2EA]/70 sm:text-base">
              {t.projects.sectionSubtitle}
            </p>
          </div>
        </FadeIn>

        {/* TIER 1: 4 Sticky-Stacking Bento Flagship Cards */}
        <div
          ref={deckRef}
          data-testid="flagship-deck"
          className="space-y-10 sm:space-y-14"
        >
          {flagshipProjects.map((project, idx) => (
            <StickyBentoCard
              key={project.id}
              project={project}
              idx={idx}
              totalCards={flagshipProjects.length}
              progress={scrollYProgress}
              locale={locale}
              openLiveLabel={t.projects.openLive}
              viewCodeLabel={t.projects.viewCode}
              inspectLabel={t.projects.inspectDetail}
              reducedMotion={reducedMotion}
              onSelect={() => onSelectProject(project)}
            />
          ))}
        </div>

        {/* TIER 2: Full 10-Project Interactive Archive */}
        <div className="mt-28 border-t border-[#D7E2EA]/15 pt-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                {t.projects.indexHeading}
              </h3>
              <p className="mt-1.5 text-sm font-light text-[#D7E2EA]/70">
                {t.projects.indexHint}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t.projects.indexHeading}
              className="flex flex-wrap gap-1.5 rounded-full border border-[#D7E2EA]/20 bg-[#141519] p-1.5"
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
                    className={`relative rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors sm:text-sm ${
                      isSelected
                        ? 'text-[#0C0C0C]'
                        : 'text-[#D7E2EA]/75 hover:text-white'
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
                        className="absolute inset-0 z-0 rounded-full bg-[#D7E2EA]"
                      />
                    )}
                    <span className="relative z-10">
                      {t.projects.tabs[tab]}{' '}
                      <span className="font-mono text-[11px] opacity-75">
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
            onMouseLeave={handleIndexMouseLeave}
            className="relative mt-8 overflow-visible rounded-[36px] border border-[#D7E2EA]/20 bg-[#141519]"
          >
            {enableDesktopMotion && (
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.18 }}
                    style={{ x: previewX, y: previewY, rotate: previewRotate }}
                    className="pointer-events-none absolute left-0 top-0 z-30 hidden w-[320px] overflow-hidden rounded-3xl border border-[#D7E2EA]/35 bg-[#0C0C0C] shadow-2xl will-change-transform lg:block"
                  >
                    <div
                      className="h-1 w-full"
                      style={{ backgroundColor: hoveredProject.accentHex }}
                    />
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#18191E]">
                      <AnimatePresence mode="popLayout">
                        <motion.img
                          key={hoveredProject.id}
                          src={assetUrl(hoveredProject.screenshotPath)}
                          alt=""
                          initial={{ opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 h-full w-full object-cover object-top"
                        />
                      </AnimatePresence>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3 text-xs">
                      <span className="font-display font-semibold uppercase text-white">
                        {hoveredProject.title}
                      </span>
                      <span className="font-mono text-[11px] text-[#FF9640]">
                        {hoveredProject.deployHost}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}

            <div className="divide-y divide-[#D7E2EA]/12">
              {filteredIndex.map((project, idx) => (
                <div
                  key={project.id}
                  onMouseEnter={() => enableDesktopMotion && setHoveredProject(project)}
                  className="group flex flex-col gap-4 p-5 transition-colors duration-200 hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6"
                >
                  <button
                    type="button"
                    data-testid={`index-row-${project.id}`}
                    onClick={() => onSelectProject(project)}
                    className="flex flex-1 items-start gap-4 text-left sm:items-center"
                  >
                    <span className="block h-14 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#D7E2EA]/15 bg-[#1B1C22] lg:hidden">
                      <img
                        src={assetUrl(project.screenshotPath)}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </span>

                    <span className="hidden font-display text-2xl font-black text-[#D7E2EA]/35 transition-colors duration-200 group-hover:text-[#D7E2EA] lg:inline">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      <span className="flex flex-wrap items-center gap-2.5">
                        <span className="font-display text-lg font-bold uppercase tracking-tight text-white transition-colors group-hover:text-[#FF9640] sm:text-xl">
                          {project.title}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: project.accentHex }}
                        />
                      </span>
                      <span className="mt-0.5 block text-sm font-light text-[#D7E2EA]/65">
                        {project.subtitle[locale]}
                      </span>
                    </span>
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#D7E2EA]/15 bg-[#0C0C0C] px-3 py-1 font-mono text-[11px] text-[#D7E2EA]/75"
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
                        aria-label={`${t.projects.openLive}: ${project.title}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E2EA]/35 bg-[#0C0C0C] text-[#D7E2EA] transition-all hover:-translate-y-0.5 hover:border-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.projects.viewCode}: ${project.title}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C] text-[#D7E2EA]/75 transition-all hover:-translate-y-0.5 hover:border-[#D7E2EA] hover:text-white"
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
