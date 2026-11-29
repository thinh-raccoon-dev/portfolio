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

  it('renders AboutJourney with FPT University Software Engineering milestone and SVG spine', () => {
    wrap(<AboutJourney />);
    expect(screen.getByText(/Kỹ thuật Phần mềm — ĐH FPT/i)).toBeInTheDocument();
    expect(screen.getByTestId('journey-svg-spine')).toBeInTheDocument();
  });

  it('keeps Tier 1 Flagship deck fixed at 4 cards while Tier 2 filters across all tabs with zero empty states', async () => {
    const user = userEvent.setup();
    const onSelectProject = vi.fn();
    wrap(<ProjectsShowcase onSelectProject={onSelectProject} />);

    const flagshipDeck = screen.getByTestId('flagship-deck');
    const deployedIndex = screen.getByTestId('deployed-index');

    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(4);
    expect(within(deployedIndex).getByText('PRM393 Exam Studio')).toBeInTheDocument();
    expect(within(deployedIndex).queryByText('ALBA 34 — TheBuild')).not.toBeInTheDocument();

    // Switch through every filter tab and assert Tier 1 remains strictly 4 cards
    await user.click(screen.getByRole('tab', { name: /Tất cả/i }));
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(8);
    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);

    await user.click(screen.getByRole('tab', { name: /Creative UI/i }));
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(4);
    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);

    await user.click(screen.getByRole('tab', { name: /Full-stack/i }));
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(3);
    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);

    await user.click(screen.getByRole('tab', { name: /Media & EdTech/i }));
    expect(within(deployedIndex).getAllByTestId(/^index-row-/)).toHaveLength(3);
    expect(within(flagshipDeck).getAllByTestId(/^flagship-card-/)).toHaveLength(4);

    // Clicking a row selects that project
    await user.click(within(deployedIndex).getByTestId('index-row-prm393-studio'));
    expect(onSelectProject).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'prm393-studio' })
    );
  });

  it('shows conditional GitHub link cleanly in ProjectModal and closes on Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    const anivsub = PROJECTS.find((p) => p.id === 'anivsub')!;
    const { rerender } = wrap(<ProjectModal project={anivsub} onClose={onClose} />);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('link', { name: /Mở trang Live/i })).toHaveAttribute(
      'href',
      'https://anivsub.vercel.app'
    );
    expect(within(dialog).queryByRole('link', { name: /Xem GitHub/i })).not.toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);

    const alba = PROJECTS.find((p) => p.id === 'alba-34')!;
    rerender(
      <ThemeProvider>
        <LanguageProvider>
          <ProjectModal project={alba} onClose={onClose} />
        </LanguageProvider>
      </ThemeProvider>
    );
    expect(screen.getByRole('link', { name: /Xem GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/thinh-raccoon-dev/TheBuild'
    );
  });
});
