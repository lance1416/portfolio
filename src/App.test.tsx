import { act, render, screen } from '@testing-library/react';
import { MotionConfig } from 'motion/react';
import { StrictMode } from 'react';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CommandPaletteProvider } from '@/context/CommandPaletteContext';
import { TerminalProvider } from '@/context/TerminalContext';
import { ThemeProvider } from '@/context/ThemeContext';
import MainLayout from '@/layouts/MainLayout';
import ErrorPage from '@/pages/ErrorPage';
import Experience from '@/pages/Experience';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import Projects from '@/pages/Projects';
import Research from '@/pages/Research';

function navigate(path: string) {
  act(() => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
}

/** The tree in `src/routes.ts`, without the framework's build step. */
const createRouter = () =>
  createBrowserRouter([
    {
      Component: MainLayout,
      ErrorBoundary: ErrorPage,
      children: [
        { index: true, Component: Home },
        { path: 'experience', Component: Experience },
        { path: 'projects', Component: Projects },
        { path: 'research', Component: Research },
        { path: '*', Component: NotFound },
      ],
    },
  ]);

function renderApp() {
  return render(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <TerminalProvider>
            <CommandPaletteProvider>
              <RouterProvider router={createRouter()} />
            </CommandPaletteProvider>
          </TerminalProvider>
        </ThemeProvider>
      </MotionConfig>
    </StrictMode>,
  );
}

/** Makes the Projects page choose the one-screen 3D ring. */
function simulateRoomyScreen() {
  vi.mocked(window.matchMedia).mockImplementation(
    (query: string) =>
      ({
        matches: query.includes('min-width: 1024px'),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }) as unknown as MediaQueryList,
  );
}

const ROUTES = [
  ['/', { level: 1, name: 'Sinan Li' }],
  ['/experience', { level: 1, name: 'Experience' }],
  ['/projects', { level: 1, name: 'Projects' }],
  ['/research', { level: 1, name: 'Research' }],
  ['/no-such-page', { level: 1, name: 'Page not found' }],
] as const;

describe('App', () => {
  let consoleError: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleError = vi.spyOn(console, 'error');
    window.history.replaceState({}, '', '/');
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each([
    ['swipe strip', false],
    ['3D ring', true],
  ])(
    'visits every route and back without errors (Projects as %s)',
    async (_, ring) => {
      if (ring) simulateRoomyScreen();
      renderApp();

      for (const [path, heading] of [...ROUTES, ROUTES[0]]) {
        navigate(path);
        expect(
          await screen.findByRole('heading', heading),
          `heading on ${path}`,
        ).toBeInTheDocument();

        if (path === '/projects') {
          // Only the strip's cards carry a "Project 01" label (both layouts
          // have the counter's "Show …" bars).
          const stripCards = screen.queryAllByText('Project 01');
          expect(stripCards.length > 0).toBe(!ring);
        }
      }

      expect(screen.queryByText('Something broke')).not.toBeInTheDocument();
      expect(consoleError).not.toHaveBeenCalled();
    },
  );
});
