import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../context/ThemeContext';
import { LanguageProvider } from '../context/LanguageContext';
import { SkillsWorkbench } from './sections/SkillsWorkbench';
import { ServicesWorkflow } from './sections/ServicesWorkflow';
import { ContactLaunchpad } from './sections/ContactLaunchpad';

function wrap(ui: React.ReactElement) {
  return render(
    <ThemeProvider>
      <LanguageProvider>{ui}</LanguageProvider>
    </ThemeProvider>
  );
}

describe('SkillsWorkbench, ServicesWorkflow, and ContactLaunchpad', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('cross-links clicking a skill to its matching live deployed projects', async () => {
    const user = userEvent.setup();
    const onSelectProject = vi.fn();
    wrap(<SkillsWorkbench onSelectProject={onSelectProject} />);

    const reactBtn = screen.getByRole('button', { name: /React 19/i });
    expect(reactBtn).toHaveAttribute('aria-pressed', 'false');

    await user.click(reactBtn);
    expect(reactBtn).toHaveAttribute('aria-pressed', 'true');

    const proofStrip = screen.getByTestId('skill-proof-strip');
    expect(within(proofStrip).getByText('Hộ chiếu Trải nghiệm Đồng Tháp')).toBeInTheDocument();
    expect(within(proofStrip).getByText('AniVSub')).toBeInTheDocument();

    await user.click(within(proofStrip).getByRole('button', { name: /AniVSub/i }));
    expect(onSelectProject).toHaveBeenCalledWith(expect.objectContaining({ id: 'anivsub' }));
  });

  it('switches workflow steps and forwards service booking intent', async () => {
    const user = userEvent.setup();
    const onBookService = vi.fn();
    wrap(<ServicesWorkflow onBookService={onBookService} />);

    const step3Tab = screen.getByRole('tab', { name: /03/i });
    await user.click(step3Tab);
    expect(step3Tab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/TypeScript/i)).toBeInTheDocument();

    const bookButtons = screen.getAllByRole('button', { name: /Trao đổi gói này/i });
    await user.click(bookButtons[0]);
    expect(onBookService).toHaveBeenCalledWith('landing');
  });

  it('renders all contact channels, reacts with peeking RaccoonMascot, encodes Gmail link, and falls back safely when clipboard is unavailable', async () => {
    const user = userEvent.setup();
    const onIntentChange = vi.fn();
    const onNotify = vi.fn();

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    });
    document.execCommand = vi.fn().mockReturnValue(true);

    wrap(
      <ContactLaunchpad
        selectedIntent="landing"
        onIntentChange={onIntentChange}
        onNotify={onNotify}
      />
    );

    expect(screen.getByText('thinh.raccoon@gmail.com')).toBeInTheDocument();
    expect(screen.getAllByText('0559 642 921').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('0775 068 754')).toBeInTheDocument();
    expect(screen.getByText('@RaccoonDev0109')).toBeInTheDocument();

    const peeking = screen.getByTestId('raccoon-mascot-peeking');
    expect(peeking).toHaveAttribute('data-mood', 'idle');

    const speechBubble = screen.getByTestId('raccoon-speech-bubble');
    expect(speechBubble.className).toContain('left-0');
    expect(speechBubble.className).not.toContain('-translate-x-1/2');

    await user.hover(screen.getByTestId('contact-channel-telegram'));
    expect(screen.getByTestId('raccoon-mascot-peeking')).toHaveAttribute('data-mood', 'telegram');

    // Copy phone number with clipboard API absent -> must not throw & must notify
    const copyBtns = screen.getAllByRole('button', { name: /Chép/i });
    await user.click(copyBtns[0]);
    expect(onNotify).toHaveBeenCalled();

    // Type Vietnamese message and verify encoded Gmail compose link
    await user.type(screen.getByLabelText(/Tên của bạn/i), 'Minh & Team');
    await user.type(screen.getByLabelText(/Nội dung ngắn gọn/i), 'Cần làm web sáng tạo?');

    const gmailLink = screen.getByRole('link', { name: /Mở Gmail gửi ngay/i });
    const parsed = new URL(gmailLink.getAttribute('href')!);
    expect(parsed.searchParams.get('to')).toBe('thinh.raccoon@gmail.com');
    expect(parsed.searchParams.get('body')).toContain('Minh & Team');
    expect(parsed.searchParams.get('body')).toContain('Cần làm web sáng tạo?');
  });
});
