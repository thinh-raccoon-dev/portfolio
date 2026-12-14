import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from '../ui/MagneticButton';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/55">
      <div className="raccoon-tail-track h-1 w-full opacity-40" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-[var(--text-primary)]">
            {PROFILE.fullName} · {t.footer.rights}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {t.footer.tagline}
          </p>
        </div>

        <MagneticButton strength={0.85}>
          <a
            href="#top"
            className="ms-sheen-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </MagneticButton>
      </div>
    </footer>
  );
}
