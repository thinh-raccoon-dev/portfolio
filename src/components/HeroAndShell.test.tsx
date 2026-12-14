import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../context/ThemeContext';
import { LanguageProvider } from '../context/LanguageContext';
import { Navbar } from './layout/Navbar';
import { Hero } from './sections/Hero';
import { KineticMarquee } from './sections/KineticMarquee';
import { RaccoonTailProgress } from './layout/RaccoonTailProgress';

function renderShell() {
  return render(
    <ThemeProvider>
      <LanguageProvider>
        <RaccoonTailProgress />
        <Navbar />
        <Hero />
        <KineticMarquee />
      </LanguageProvider>
    </ThemeProvider>
  );
}

describe('RaccoonMascot, Navbar, and Hero shell', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.lang = 'vi';
    vi.restoreAllMocks();
  });

  it('renders brand RaccoonMascot in Navbar + Hero Seal, and flips sunglasses on theme toggle', async () => {
    const user = userEvent.setup();
    renderShell();

    expect(screen.getByText('Thinh.Raccoon.Dev')).toBeInTheDocument();
    const mascots = screen.getAllByTestId(/raccoon-mascot-/);
    expect(mascots.length).toBeGreaterThanOrEqual(2);
    for (const m of mascots) {
      expect(m).toHaveAttribute('data-sunglasses', 'off');
    }

    const themeBtn = screen.getByRole('button', { name: /Chuyển sang giao diện Sáng/i });
    await user.click(themeBtn);

    expect(document.documentElement.dataset.theme).toBe('light');
    for (const m of screen.getAllByTestId(/raccoon-mascot-/)) {
      expect(m).toHaveAttribute('data-sunglasses', 'on');
    }
  });

  it('switches Hero headline and CTA language cleanly between VI and EN', async () => {
    const user = userEvent.setup();
    renderShell();

    expect(screen.getByRole('link', { name: /Khám phá 10 dự án live/i })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('link', { name: /Trao đổi hợp tác/i })).toHaveAttribute('href', '#contact');
    const cvViLink = screen.getByRole('link', { name: /Tải CV/i });
    expect(cvViLink.getAttribute('href')).toContain('cv/Lai-Van-Thinh-CV-VI.pdf');

    const portrait = screen.getByRole('img', { name: /Lại Văn Thịnh/i });
    expect(portrait.getAttribute('src')).toContain('images/raccoon-portrait.jpg');

    const langBtn = screen.getByRole('button', { name: /Chuyển sang Tiếng Anh/i });
    await user.click(langBtn);

    expect(screen.getByRole('link', { name: /Explore 10 live projects/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Let's collaborate/i })).toBeInTheDocument();
    const cvEnLink = screen.getByRole('link', { name: /Download CV/i });
    expect(cvEnLink.getAttribute('href')).toContain('cv/Lai-Van-Thinh-CV-EN.pdf');
  });

  it('respects prefers-reduced-motion without starting continuous requestAnimationFrame loops across Hero and KineticMarquee', () => {
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));

    renderShell();
    expect(screen.getByTestId('studio-atmosphere')).toBeInTheDocument();
    expect(screen.getByTestId('kinetic-marquee')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/web thật sáng tạo\./i);
    expect(rafSpy).not.toHaveBeenCalled();
  });
});
