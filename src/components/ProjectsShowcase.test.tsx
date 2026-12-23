import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../context/ThemeContext';
import { LanguageProvider } from '../context/LanguageContext';
import { PROJECTS } from '../data/projects';
import { AboutJourney } from './sections/AboutJourney';
import { ProjectsShowcase } from './sections/ProjectsShowcase';
import { ProjectModal } from './ui/ProjectModal';

function wrap(ui: React.ReactElement) {
  return render(
    <ThemeProvider>
      <LanguageProvider>{ui}</LanguageProvider>
    </ThemeProvider>
  );
}

describe('AboutJourney, ProjectsShowcase, and ProjectModal', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders AboutJourney with FPT University, FPT Software OJT milestone, certificates, and SVG spine', () => {
    wrap(<AboutJourney />);
    expect(screen.getByRole('heading', { name: /Kỹ thuật Phần mềm — ĐH FPT/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /FPT Software — CN Cần Thơ/i })).toBeInTheDocument();
    expect(screen.getAllByText(/OJT261263/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/Summit 2/i)).toBeInTheDocument();
    expect(screen.getByText(/Web Design for Everybody/i)).toBeInTheDocument();
    expect(screen.getByTestId('journey-svg-spine')).toBeInTheDocument();
  });

  it('keeps Tier 1 Flagship deck fixed at 4 cards while Tier 2 filters across all tabs with zero empty states', async () => {
    const user = userEvent.setup();
    const onSelectProject = vi.fn();
    wrap(<ProjectsShowcase onSelectProject={onSelectProject} />);

    const flagshipDeck = screen.getByTestId('flagship-deck');
    const deployedIndex = screen.getByTestId('deployed-index');

    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);
    expect(within(flagshipDeck).getByText(/Solène — Pearl Rituals/i)).toBeInTheDocument();
    const firstStageBtn = within(flagshipDeck).getByRole('button', {
      name: /Xem chi tiết: ALBA 34 — TheBuild/i,
    });
    expect(firstStageBtn.className).not.toContain('focus-visible:outline-none');
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(7);
    expect(within(deployedIndex).getByText(/Kamigo — Xe Điện Riêng 24\/7/i)).toBeInTheDocument();
    expect(within(deployedIndex).getByText(/KŌBŌ Flagship Store/i)).toBeInTheDocument();
    expect(within(deployedIndex).getByText(/GymDay/i)).toBeInTheDocument();
    expect(within(deployedIndex).getByText('PRM393 Exam Studio')).toBeInTheDocument();
    expect(within(deployedIndex).queryByText('ALBA 34 — TheBuild')).not.toBeInTheDocument();
    expect(within(deployedIndex).queryByText(/Solène — Pearl Rituals/i)).not.toBeInTheDocument();

    // Switch through every filter tab and assert Tier 1 remains strictly 4 cards
    await user.click(screen.getByRole('tab', { name: /Tất cả/i }));
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(11);
    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);

    await user.click(screen.getByRole('tab', { name: /Creative UI/i }));
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(7);
    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);

    await user.click(screen.getByRole('tab', { name: /Full-stack/i }));
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(2);
    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);

    await user.click(screen.getByRole('tab', { name: /Ứng dụng & Tiện ích/i }));
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(3);
    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);

    // Clicking a row selects that project
    await user.click(within(deployedIndex).getByTestId('index-row-prm393-studio'));
    expect(onSelectProject).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'prm393-studio' })
    );
  });

  it('keeps Tier 2 Open Live / View GitHub links out of role=button so Enter navigates instead of opening modal', async () => {
    const user = userEvent.setup();
    const onSelectProject = vi.fn();
    wrap(<ProjectsShowcase onSelectProject={onSelectProject} />);

    const deployedIndex = screen.getByTestId('deployed-index');
    const liveLink = within(deployedIndex).getByRole('link', {
      name: /Mở trang Live: PRM393 Exam Studio/i,
    });
    expect(liveLink.closest('[role="button"]')).toBeNull();

    liveLink.focus();
    await user.keyboard('{Enter}');
    expect(onSelectProject).not.toHaveBeenCalled();
  });

  it('marks ProjectModal with data-lenis-prevent, traps Tab focus, and does not steal focus on parent re-render', async () => {
    const user = userEvent.setup();
    const onClose1 = vi.fn();
    const onClose2 = vi.fn();
    const alba = PROJECTS.find((p) => p.id === 'alba-34')!;

    const { rerender } = wrap(<ProjectModal project={alba} onClose={onClose1} />);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('data-lenis-prevent');
    expect(dialog.parentElement).toHaveAttribute('data-lenis-prevent');

    const closeBtn = within(dialog).getByRole('button', { name: /Đóng cửa sổ/i });
    const githubLink = within(dialog).getByRole('link', { name: /Xem GitHub/i });

    // Focus GitHub link (last focusable element), re-render parent with new onClose callback
    githubLink.focus();
    rerender(
      <ThemeProvider>
        <LanguageProvider>
          <ProjectModal project={alba} onClose={onClose2} />
        </LanguageProvider>
      </ThemeProvider>
    );
    await new Promise((r) => setTimeout(r, 40));
    expect(document.activeElement).toBe(githubLink);

    // Tab from last focusable element must wrap to first focusable (closeBtn)
    await user.tab();
    expect(document.activeElement).toBe(closeBtn);

    // Shift+Tab from first focusable must wrap back to last focusable (githubLink)
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(githubLink);
  });

  it('shows Law Office Live & GitHub links, omits GitHub when private, and closes on Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    const lawOffice = PROJECTS.find((p) => p.id === 'law-office')!;
    const { rerender } = wrap(<ProjectModal project={lawOffice} onClose={onClose} />);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('link', { name: /Mở trang Live/i })).toHaveAttribute(
      'href',
      'https://law-office-alpha.vercel.app/'
    );
    expect(within(dialog).getByRole('link', { name: /Xem GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/thinh-raccoon-dev/Law-office'
    );

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);

    const privateSample = { ...lawOffice, githubUrl: undefined };
    rerender(
      <ThemeProvider>
        <LanguageProvider>
          <ProjectModal project={privateSample} onClose={onClose} />
        </LanguageProvider>
      </ThemeProvider>
    );
    expect(screen.queryByRole('link', { name: /Xem GitHub/i })).not.toBeInTheDocument();
  });
});
