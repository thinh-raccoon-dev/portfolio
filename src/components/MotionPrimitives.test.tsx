import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../context/ThemeContext';
import { SpotlightCard } from './ui/SpotlightCard';
import { MagneticButton } from './ui/MagneticButton';
import { Magnet } from './ui/Magnet';
import { AnimatedText } from './ui/AnimatedText';
import { ContactButton } from './ui/ContactButton';
import { LiveProjectButton } from './ui/LiveProjectButton';
import { CountUpNumber } from './ui/CountUpNumber';
import { SignatureCurtain, CURTAIN_SESSION_KEY } from './ui/SignatureCurtain';

function mockMedia({
  reducedMotion = false,
  coarsePointer = false,
}: {
  reducedMotion?: boolean;
  coarsePointer?: boolean;
} = {}) {
  vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
    matches:
      (query.includes('prefers-reduced-motion') && reducedMotion) ||
      (query.includes('pointer: coarse') && coarsePointer),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));
}

function mockReducedMotion(enabled: boolean) {
  mockMedia({ reducedMotion: enabled });
}

describe('60fps tactile motion primitives & SignatureCurtain', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('SignatureCurtain renders once per session, sets sessionStorage, and dismisses immediately on Escape', async () => {
    mockReducedMotion(false);
    const user = userEvent.setup();
    const onRevealStart = vi.fn();

    render(
      <ThemeProvider>
        <SignatureCurtain onRevealStart={onRevealStart} />
      </ThemeProvider>
    );

    expect(screen.getByTestId('signature-curtain')).toBeInTheDocument();
    expect(screen.getByText('Thinh.Raccoon.Dev')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(onRevealStart).toHaveBeenCalledTimes(1);
    expect(window.sessionStorage.getItem(CURTAIN_SESSION_KEY)).toBe('1');
  });

  it('SignatureCurtain skips immediately on repeat session visits', () => {
    mockReducedMotion(false);
    window.sessionStorage.setItem(CURTAIN_SESSION_KEY, '1');
    const onRevealStart = vi.fn();

    render(
      <ThemeProvider>
        <SignatureCurtain onRevealStart={onRevealStart} />
      </ThemeProvider>
    );

    expect(screen.queryByTestId('signature-curtain')).not.toBeInTheDocument();
    expect(onRevealStart).toHaveBeenCalledTimes(1);
  });

  it('SignatureCurtain bypasses completely under prefers-reduced-motion', () => {
    mockReducedMotion(true);
    const onRevealStart = vi.fn();

    render(
      <ThemeProvider>
        <SignatureCurtain onRevealStart={onRevealStart} />
      </ThemeProvider>
    );

    expect(screen.queryByTestId('signature-curtain')).not.toBeInTheDocument();
    expect(onRevealStart).toHaveBeenCalledTimes(1);
  });

  it('SignatureCurtain survives restricted sessionStorage without throwing', async () => {
    mockReducedMotion(false);
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    const onRevealStart = vi.fn();

    render(
      <ThemeProvider>
        <SignatureCurtain onRevealStart={onRevealStart} />
      </ThemeProvider>
    );

    const curtain = screen.getByTestId('signature-curtain');
    fireEvent.click(curtain);
    expect(onRevealStart).toHaveBeenCalledTimes(1);
  });

  it('SpotlightCard preserves outer overflow for outside markers and writes CSS spotlight vars on pointermove', () => {
    mockReducedMotion(false);
    render(
      <SpotlightCard data-testid="spot-card" accentRgb="56, 189, 248" className="rounded-2xl">
        <span>Card Body</span>
      </SpotlightCard>
    );

    const card = screen.getByTestId('spot-card');
    expect(card.className).not.toContain('overflow-hidden');
    expect(card.style.getPropertyValue('--spot-rgb')).toBe('56, 189, 248');

    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue({
      left: 100,
      top: 50,
      width: 300,
      height: 200,
      right: 400,
      bottom: 250,
      x: 100,
      y: 50,
      toJSON: () => ({}),
    });

    fireEvent(
      card,
      new MouseEvent('pointermove', { bubbles: true, clientX: 160, clientY: 110 })
    );
    expect(card.style.getPropertyValue('--spot-x')).toBe('60px');
    expect(card.style.getPropertyValue('--spot-y')).toBe('60px');
  });

  it('CountUpNumber renders final value immediately with zero requestAnimationFrame under prefers-reduced-motion', () => {
    mockReducedMotion(true);
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');

    render(<CountUpNumber value={10} active />);
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(rafSpy).not.toHaveBeenCalled();
  });

  it('MagneticButton keeps child anchor/button interactive and focusable', async () => {
    mockReducedMotion(false);
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <MagneticButton>
        <button type="button" onClick={onClick}>
          Launch
        </button>
      </MagneticButton>
    );

    const btn = screen.getByRole('button', { name: 'Launch' });
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('SignatureCurtain calls preventDefault on Spacebar skip so underlying page does not scroll', () => {
    mockReducedMotion(false);
    const onRevealStart = vi.fn();

    render(
      <ThemeProvider>
        <SignatureCurtain onRevealStart={onRevealStart} />
      </ThemeProvider>
    );

    const spaceEvent = new KeyboardEvent('keydown', { key: ' ', cancelable: true });
    act(() => {
      window.dispatchEvent(spaceEvent);
    });
    expect(spaceEvent.defaultPrevented).toBe(true);
    expect(onRevealStart).toHaveBeenCalledTimes(1);
  });

  it('SpotlightCard and MagneticButton gracefully no-op pointer physics on coarse touch pointers', async () => {
    mockMedia({ reducedMotion: false, coarsePointer: true });
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <SpotlightCard data-testid="coarse-spot" className="rounded-2xl">
        <MagneticButton>
          <button type="button" onClick={onClick}>
            Touch CTA
          </button>
        </MagneticButton>
      </SpotlightCard>
    );

    const card = screen.getByTestId('coarse-spot');
    expect(card.querySelector('.spotlight-surface')).toBeNull();
    expect(card.querySelector('.spotlight-border')).toBeNull();

    fireEvent(
      card,
      new MouseEvent('pointermove', { bubbles: true, clientX: 80, clientY: 40 })
    );
    expect(card.style.getPropertyValue('--spot-x')).toBe('');

    await user.click(screen.getByRole('button', { name: 'Touch CTA' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('Magnet tracks mouse within padding radius and resets outside radius', () => {
    mockMedia({ reducedMotion: false, coarsePointer: false });
    render(
      <Magnet padding={150} strength={3} className="magnet-outer">
        <div data-testid="magnet-child">Portrait</div>
      </Magnet>
    );

    const child = screen.getByTestId('magnet-child');
    const inner = child.parentElement!;
    const outer = inner.parentElement!;

    vi.spyOn(outer, 'getBoundingClientRect').mockReturnValue({
      left: 200,
      top: 100,
      width: 200,
      height: 300,
      right: 400,
      bottom: 400,
      x: 200,
      y: 100,
      toJSON: () => ({}),
    });

    // Center is (300, 250). Mouse at (360, 310) -> dx = 20, dy = 20
    fireEvent(window, new MouseEvent('mousemove', { clientX: 360, clientY: 310 }));
    expect(inner.style.transform).toContain('translate3d(20.00px, 20.00px, 0px)');

    // Outside 150px padding -> resets to 0
    fireEvent(window, new MouseEvent('mousemove', { clientX: 800, clientY: 800 }));
    expect(inner.style.transform).toBe('translate3d(0px, 0px, 0px)');
  });

  it('AnimatedText exposes accessible paragraph label and renders ContactButton / LiveProjectButton', () => {
    mockReducedMotion(false);
    render(
      <div>
        <AnimatedText text="Crafting striking 3D and 60fps web experiences." />
        <ContactButton href="#contact" label="Contact Me" />
        <LiveProjectButton href="https://nailplus.vercel.app/" label="Live Project" />
      </div>
    );

    expect(
      screen.getByLabelText('Crafting striking 3D and 60fps web experiences.')
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact Me' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: 'Live Project' })).toHaveAttribute(
      'href',
      'https://nailplus.vercel.app/'
    );
  });
});
