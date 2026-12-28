import { Moon, Pause, Play, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useTheme } from '@/context/ThemeContext';
import { NAV_LINKS } from '@/data/navigation';
import { profile } from '@/data/profile';
import { useAnimations } from '@/hooks/useAnimations';
import { cn } from '@/utils/cn';

const underline = 'underline decoration-[3px] underline-offset-8';
const item =
  'inline-flex min-h-11 items-center px-3 pt-0.5 font-bold hover:underline hover:decoration-[3px] hover:underline-offset-8';

/** Icon buttons for the two site-wide switches. */
function Switches() {
  const { isDark, toggleTheme } = useTheme();
  const { playing, reduced, toggle } = useAnimations();
  const ThemeIcon = isDark ? Sun : Moon;
  const MotionIcon = playing ? Pause : Play;
  const button =
    'inline-flex size-11 cursor-pointer items-center justify-center rounded hover:bg-page';
  const motionLabel = playing ? 'Pause animations' : 'Play animations';
  const themeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  return (
    <div className="flex">
      {!reduced && (
        <button
          type="button"
          onClick={toggle}
          aria-label={motionLabel}
          title={motionLabel}
          className={button}
        >
          <MotionIcon aria-hidden="true" className="size-5" />
        </button>
      )}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={themeLabel}
        title={themeLabel}
        className={button}
      >
        <ThemeIcon aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}

export function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: closes on every page change
  useEffect(() => setOpen(false), [pathname]);

  // On the document, because Safari doesn't focus a button that's clicked.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const links = NAV_LINKS.map(({ name, path }) => (
    <li key={path}>
      <NavLink
        to={path}
        viewTransition
        className={({ isActive }) => cn(item, isActive && underline)}
      >
        {name}
      </NavLink>
    </li>
  ));

  return (
    <div className="no-print bg-wall">
      <nav
        aria-label="Main"
        className="container-page flex flex-wrap items-center justify-between pt-3 md:pt-4"
      >
        <Link
          to="/"
          viewTransition
          aria-current={pathname === '/' ? 'page' : undefined}
          className="inline-flex min-h-11 items-center pt-0.5 text-xl font-extrabold"
        >
          {profile.name}
        </Link>

        <div className="hidden items-center md:flex">
          <ul className="flex">
            {links}
            <li>
              <a href={profile.resumeUrl} className={item}>
                Résumé
              </a>
            </li>
          </ul>
          <div className="-mr-3 ml-2">
            <Switches />
          </div>
        </div>

        <div className="-mr-3 flex items-center md:hidden">
          <a href={profile.resumeUrl} className={item}>
            Résumé
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className={cn(item, 'cursor-pointer')}
          >
            Menu
          </button>
        </div>

        {/* In the flow, pushing the page down, so nothing is ever covered. */}
        <div
          id="menu"
          hidden={!open}
          className="-mx-3 w-full border-t border-control pt-2 md:hidden"
        >
          <ul>{links}</ul>
          <Switches />
        </div>
      </nav>
    </div>
  );
}
