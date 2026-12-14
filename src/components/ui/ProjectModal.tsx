import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Lock, X, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { assetUrl } from '../../lib/assets';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { locale, t } = useLanguage();
  const reducedMotion = useReducedMotionPref();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (!dialogRef.current?.contains(document.activeElement)) {
        closeBtnRef.current?.focus();
      }
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!current || current === first || !dialogRef.current.contains(current)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!current || current === last || !dialogRef.current.contains(current)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          data-lenis-prevent
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, y: 18 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : { type: 'spring', stiffness: 320, damping: 28, mass: 0.7 }
            }
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
          >
            {/* Top visual stage */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <motion.img
                src={assetUrl(project.screenshotPath)}
                alt={project.title}
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { clipPath: 'inset(0 0 10% 0)', scale: 1.04 }
                }
                animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-surface)] to-transparent"
              />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t.projects.modalClose}
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B0E14]/80 text-white backdrop-blur-md transition-transform hover:scale-105 hover:border-[var(--accent-primary)]"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0E14]/80 px-3 py-1 font-mono text-xs font-medium text-[#F3EFE6] backdrop-blur-md">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: project.accentHex }}
                />
                {project.deployHost} · {project.year}
              </span>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--accent-primary)] sm:text-base">
                    {project.subtitle[locale]}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-right">
                  <span className="block font-mono text-[11px] text-[var(--text-secondary)]">
                    {t.projects.modalRole}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    {project.role[locale]}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {project.summary[locale]}
              </p>

              <div className="mt-6">
                <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  {t.projects.modalHighlights}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights[locale].map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: reducedMotion ? 0 : 0.08 + idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-live)]" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  {t.projects.modalStack}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action bar */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ms-sheen-btn inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-primary-ink)] transition-transform hover:-translate-y-0.5 hover:brightness-105"
                >
                  <span>{t.projects.openLive}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    <Github className="h-4 w-4" />
                    <span>{t.projects.viewCode}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
                    <Lock className="h-3.5 w-3.5" />
                    {t.projects.privateRepoNote}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
