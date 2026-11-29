import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme } from './ThemeContext';
import { LanguageProvider, useLanguage } from './LanguageContext';

function Probe() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale, t } = useLanguage();
  return (
    <div>
      <span data-testid="theme-val">{theme}</span>
      <span data-testid="lang-val">{locale}</span>
      <span data-testid="cta-val">{t.hero.ctaPrimary}</span>
      <button type="button" onClick={toggleTheme}>
        toggle-theme
      </button>
      <button type="button" onClick={toggleLocale}>
        toggle-lang
      </button>
    </div>
  );
}

describe('ThemeProvider and LanguageProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.dataset.theme = '';
    document.documentElement.lang = '';
    vi.restoreAllMocks();
  });

  it('defaults to dark theme and Vietnamese locale and persists toggles', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <LanguageProvider>
          <Probe />
        </LanguageProvider>
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-val')).toHaveTextContent('dark');
    expect(screen.getByTestId('lang-val')).toHaveTextContent('vi');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.lang).toBe('vi');

    await user.click(screen.getByText('toggle-theme'));
    expect(screen.getByTestId('theme-val')).toHaveTextContent('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem('raccoon-theme')).toBe('light');

    await user.click(screen.getByText('toggle-lang'));
    expect(screen.getByTestId('lang-val')).toHaveTextContent('en');
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('raccoon-lang')).toBe('en');
  });

  it('falls back safely to dark/vi when localStorage holds corrupt values or throws SecurityError', () => {
    window.localStorage.setItem('raccoon-theme', 'corrupt-value');
    window.localStorage.setItem('raccoon-lang', 'fr');

    const { unmount } = render(
      <ThemeProvider>
        <LanguageProvider>
          <Probe />
        </LanguageProvider>
      </ThemeProvider>
    );
    expect(screen.getByTestId('theme-val')).toHaveTextContent('dark');
    expect(screen.getByTestId('lang-val')).toHaveTextContent('vi');
    unmount();

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    render(
      <ThemeProvider>
        <LanguageProvider>
          <Probe />
        </LanguageProvider>
      </ThemeProvider>
    );
    expect(screen.getByTestId('theme-val')).toHaveTextContent('dark');
    expect(screen.getByTestId('lang-val')).toHaveTextContent('vi');
  });
});
