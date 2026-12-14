import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profile';
import { RaccoonMascot } from '../mascot/RaccoonMascot';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { FadeIn } from '../ui/FadeIn';

export interface NavbarProps {
  activeSection?: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale, t } = useLanguage();
  const reducedMotion = useReducedMotionPref();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { id: 'about', href: '#about', label: t.nav.about },
    { id: 'services', href: '#services', label: t.nav.services },
    { id: 'projects', href: '#projects', label: t.nav.projects },
    { id: 'skills', href: '#skills', label: t.nav.skills },
    { id: 'contact', href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <FadeIn delay={0} y={-20}>
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 pb-3 pt-5 md:px-10 md:pt-7">
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 rounded-xl pr-2 text-left transition-opacity duration-200 hover:opacity-80"
          >
            <RaccoonMascot variant="navbar" />
            <div className="leading-tight">
              <span className="block font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)] sm:text-base">
                {PROFILE.handle}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                {PROFILE.fullName}
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden flex-1 items-center justify-evenly px-8 md:flex lg:px-16"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-2 py-1 text-sm font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-70 md:text-base lg:text-[1.2rem] ${
                    isActive
                      ? 'text-[var(--accent-primary)]'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                      className="absolute -bottom-1 left-2 right-2 h-[2px] rounded-full bg-[var(--accent-primary)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t.nav.switchLang}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <span className={locale === 'vi' ? 'text-[var(--accent-primary)]' : 'opacity-50'}>
                VI
              </span>
              <span className="opacity-35">/</span>
              <span className={locale === 'en' ? 'text-[var(--accent-primary)]' : 'opacity-50'}>
                EN
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.menuLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </FadeIn>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
