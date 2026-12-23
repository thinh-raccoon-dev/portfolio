import { useEffect, useRef } from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { PROJECTS } from '../../data/projects';
import { assetUrl } from '../../lib/assets';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface KineticMarqueeProps {
  onSelectProject?: (project: ProjectItem) => void;
}

const MID = Math.ceil(PROJECTS.length / 2);
const ROW_1_SOURCE = PROJECTS.slice(0, MID);
const ROW_2_SOURCE = PROJECTS.slice(MID);

const ROW_1_TRIPLED = [...ROW_1_SOURCE, ...ROW_1_SOURCE, ...ROW_1_SOURCE];
const ROW_2_TRIPLED = [...ROW_2_SOURCE, ...ROW_2_SOURCE, ...ROW_2_SOURCE];

export function KineticMarquee({ onSelectProject }: KineticMarqueeProps) {
  const reducedMotion = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement | null>(null);
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      if (row1Ref.current) row1Ref.current.style.transform = 'translate3d(0px, 0px, 0px)';
      if (row2Ref.current) row2Ref.current.style.transform = 'translate3d(0px, 0px, 0px)';
      return;
    }

    const updatePositions = () => {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = section.offsetTop;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${(offset - 620).toFixed(1)}px, 0px, 0px)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${(-(offset - 220)).toFixed(1)}px, 0px, 0px)`;
      }
    };

    updatePositions();
    window.addEventListener('scroll', updatePositions, { passive: true });
    window.addEventListener('resize', updatePositions, { passive: true });
    return () => {
      window.removeEventListener('scroll', updatePositions);
      window.removeEventListener('resize', updatePositions);
    };
  }, [reducedMotion]);

  const renderTile = (
    project: ProjectItem,
    idx: number,
    rowTag: string,
    sourceCount: number
  ) => {
    const isDuplicate = idx >= sourceCount;
    return (
      <button
        key={`${rowTag}-${project.id}-${idx}`}
        type="button"
        tabIndex={isDuplicate ? -1 : 0}
        aria-hidden={isDuplicate ? true : undefined}
        onClick={() => onSelectProject?.(project)}
        className="group relative h-[190px] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#141416] text-left shadow-xl sm:h-[235px] sm:w-[370px] md:h-[270px] md:w-[420px]"
      >
        <img
          src={assetUrl(project.screenshotPath)}
          alt={isDuplicate ? '' : project.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <div>
            <span className="block font-display text-sm font-bold uppercase tracking-wide text-white sm:text-base">
              {project.title}
            </span>
            <span className="font-mono text-[11px] text-[#D7E2EA]/80">
              {project.deployHost} · {project.year}
            </span>
          </div>
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: project.accentHex }}
          />
        </div>
      </button>
    );
  };

  return (
    <section
      ref={sectionRef}
      data-testid="kinetic-marquee"
      aria-label="Live project visual showcase"
      className="relative overflow-x-clip bg-[var(--bg-base)] pb-10 pt-20 sm:pt-28 md:pt-36"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: Moves RIGHT on scroll */}
        <div
          ref={row1Ref}
          style={{ willChange: reducedMotion ? undefined : 'transform' }}
          className="flex w-max items-center gap-3"
        >
          {ROW_1_TRIPLED.map((project, idx) =>
            renderTile(project, idx, 'r1', ROW_1_SOURCE.length)
          )}
        </div>

        {/* Row 2: Moves LEFT on scroll */}
        <div
          ref={row2Ref}
          style={{ willChange: reducedMotion ? undefined : 'transform' }}
          className="flex w-max items-center gap-3"
        >
          {ROW_2_TRIPLED.map((project, idx) =>
            renderTile(project, idx, 'r2', ROW_2_SOURCE.length)
          )}
        </div>
      </div>
    </section>
  );
}
