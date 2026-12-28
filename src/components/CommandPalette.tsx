import { type KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { useCommandPalette } from '@/context/CommandPaletteContext';
import { useTerminal } from '@/context/TerminalContext';
import { useTheme } from '@/context/ThemeContext';
import { NAV_LINKS } from '@/data/navigation';
import { profile } from '@/data/profile';
import { projectPath, projects } from '@/data/projects';
import { cn } from '@/utils/cn';

interface Option {
  name: string;
  /** Extra words that find it, such as a project's stack. */
  keywords?: string;
  run: () => void;
}

/** Search over pages, projects and actions, in a native modal dialog. */
export function CommandPalette() {
  const { isOpen, close } = useCommandPalette();
  const { openTerminal } = useTerminal();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelected(0);
      dialog.current?.showModal();
    } else {
      dialog.current?.close();
    }
  }, [isOpen]);

  const go = (path: string) => navigate(path, { viewTransition: true });
  const options: Option[] = [
    { name: 'Home', run: () => go('/') },
    ...NAV_LINKS.map(({ name, path }) => ({ name, run: () => go(path) })),
    ...projects.map((p) => ({
      name: p.title,
      keywords: `${p.kind} ${p.stack.join(' ')}`,
      run: () => go(projectPath(p.id)),
    })),
    {
      name: 'Résumé',
      keywords: 'resume cv pdf',
      run: () => window.location.assign(profile.resumeUrl),
    },
    {
      name: `Email ${profile.email}`,
      keywords: 'contact',
      run: () => window.location.assign(`mailto:${profile.email}`),
    },
    {
      name: isDark ? 'Switch to light theme' : 'Switch to dark theme',
      run: toggleTheme,
    },
    { name: 'Open the terminal', run: openTerminal },
  ];

  const needle = query.trim().toLowerCase();
  const found = options.filter((o) =>
    `${o.name} ${o.keywords ?? ''}`.toLowerCase().includes(needle),
  );

  const choose = (option: Option | undefined) => {
    if (!option) return;
    close();
    option.run();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!found.length) return;
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const next = (selected + step + found.length) % found.length;
      setSelected(next);
      document
        .getElementById(`${id}-${next}`)
        ?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(found[selected]);
    }
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a modal dialog
    <dialog
      ref={dialog}
      aria-label="Search"
      onClose={close}
      // A click on the dialog element itself is a click on its backdrop.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2.5rem))] rounded border border-control bg-page text-ink shadow-2xl backdrop:bg-black/50"
    >
      <div className="p-3">
        <label htmlFor={`${id}-input`} className="meta block px-2 pb-1">
          Search pages, projects and skills
        </label>
        <input
          id={`${id}-input`}
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-activedescendant={found[selected] && `${id}-${selected}`}
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={onKeyDown}
          className="h-12 w-full rounded border border-control bg-page px-3 pt-0.5"
        />
        <div
          id={`${id}-list`}
          role="listbox"
          aria-label="Results"
          className="mt-2 max-h-[45vh] overflow-y-auto"
        >
          {found.map((option, i) => (
            // biome-ignore lint/a11y/useKeyWithClickEvents: the combobox handles the keys
            <div
              key={option.name}
              id={`${id}-${i}`}
              role="option"
              tabIndex={-1}
              aria-selected={i === selected}
              onClick={() => choose(option)}
              onMouseMove={() => setSelected(i)}
              className={cn(
                'flex min-h-11 cursor-pointer items-center border-l-4 border-transparent px-3 pt-0.5 forced-colors:border-[Canvas]',
                i === selected &&
                  'border-ink bg-inset font-bold forced-colors:border-[Highlight]',
              )}
            >
              {option.name}
            </div>
          ))}
        </div>
        <p role="status" className="meta px-2 pt-2 empty:hidden">
          {isOpen && !found.length && `Nothing matches “${query}”.`}
        </p>
      </div>
    </dialog>
  );
}
