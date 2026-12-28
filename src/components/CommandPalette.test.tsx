import { act, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/render';
import { CommandPalette } from './CommandPalette';

const toggle = () =>
  act(() => {
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
  });
const input = () => screen.getByRole('combobox');
const names = () =>
  screen.getAllByRole('option').map((o) => o.textContent?.trim());
const location = () => screen.getByTestId('location').textContent;

function setup() {
  renderWithProviders(<CommandPalette />);
  toggle();
  return userEvent.setup();
}

describe('CommandPalette', () => {
  it('opens and closes with Ctrl+K', () => {
    setup();
    expect(screen.getByRole('dialog', { name: 'Search' })).toBeVisible();
    toggle();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('finds a project by what it was built with', async () => {
    const user = setup();
    await user.type(input(), 'rust');
    expect(names()).toEqual(['KidneyOS Rust']);
  });

  it.each([
    [
      'python',
      [
        'Projects Fault-tolerant job runner, PetPal',
        'Experience Fabrial Labs',
        'Research Dissertation',
      ],
    ],
    ['petpal', ['Projects PetPal']],
    ['stim', ['Research Dissertation']],
    ['research', ['Experience Fabrial Labs', 'Research']],
  ])(
    'finds the pages that mention %s, and says where',
    async (query, pages) => {
      const user = setup();
      await user.type(input(), query);
      expect(names()).toEqual(pages);
    },
  );

  it('goes to the option chosen with the arrow keys and Enter', async () => {
    const user = setup();
    await user.type(input(), '{ArrowDown}');
    const selected = screen.getByRole('option', { selected: true });
    expect(input()).toHaveAttribute('aria-activedescendant', selected.id);
    await user.keyboard('{Enter}');
    expect(location()).toBe('/projects');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('says when nothing matches, and Enter then does nothing', async () => {
    const user = setup();
    await user.type(input(), 'zzz{Enter}');
    expect(
      within(screen.getByRole('dialog')).getByRole('status'),
    ).toHaveTextContent('Nothing matches');
    expect(location()).toBe('/');
  });
});
