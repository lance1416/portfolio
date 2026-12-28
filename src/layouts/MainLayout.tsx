import { lazy, Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { CommandPalette } from '@/components/CommandPalette';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { useTerminal } from '@/context/TerminalContext';
import { profile } from '@/data/profile';

// Few visitors open the terminal, so it loads on demand.
const TerminalView = lazy(() =>
  import('@/components/TerminalView').then((m) => ({
    default: m.TerminalView,
  })),
);

/** Moves focus to the page's title, so what's read next is the new page. */
function focusTitle() {
  const title = document.querySelector<HTMLElement>('main h1');
  title?.setAttribute('tabindex', '-1');
  title?.focus({ preventScroll: true });
}

export default function MainLayout() {
  const { isTerminal } = useTerminal();
  const { pathname } = useLocation();

  const previous = useRef(pathname);
  useEffect(() => {
    if (pathname === previous.current) return;
    previous.current = pathname;
    if (!isTerminal) focusTitle();
  }, [pathname, isTerminal]);

  if (isTerminal) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-zinc-950" />}>
        <TerminalView />
      </Suspense>
    );
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      {/* A button rather than a #hash link: ScrollRestoration swallows those. */}
      <button
        type="button"
        onClick={focusTitle}
        className="btn sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-5 focus:z-10"
      >
        Skip to content
      </button>
      <Nav />
      {/* Paper has no menu or footer, so it says whose page this is. */}
      <p className="container-page hidden print:block">
        {profile.name}, {profile.email}, {profile.siteUrl}
      </p>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CommandPalette />
    </div>
  );
}
