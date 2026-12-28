import { type KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { useCommandPalette } from '@/context/CommandPaletteContext';
import { useTerminal } from '@/context/TerminalContext';
import { useTheme } from '@/context/ThemeContext';
import { experienceData } from '@/data/experience';
import { NAV_LINKS } from '@/data/navigation';
import { profile } from '@/data/profile';
import { projectPath, projects, smallProjects } from '@/data/projects';
import { dissertationData, educationData } from '@/data/research';
import { cn } from '@/utils/cn';

interface Option {
  name: string;
  /** Extra words that find it. */
  keywords?: string;
  /** What on its page matches, shown beside it. */
  why?: (matches: (text: string) => boolean) => string | undefined;
  run: () => void;
}

/** What each page has on it that has no page of its own, and its words. */
const ON_PAGE: Record<
  (typeof NAV_LINKS)[number]['path'],
  { label: string; words: string }[]
> = {
  '/projects': smallProjects.map((p) => ({
    label: p.title,
    words: `${p.title} ${p.stack.join(' ')}`,
  })),
  '/experience': experienceData.map((job) => ({
    label: job.company,
    words: `${job.company} ${job.role} ${job.skills.join(' ')}`,
  })),
  '/research': [
    {
      label: 'Dissertation',
      words: `Dissertation ${dissertationData.title} ${dissertationData.tools.join(' ')}`,
    },
    ...educationData.map((e) => ({
      label: e.institution,
      words: `${e.institution} ${e.degree} ${e.details}`,
    })),
  ],
};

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
    ...NAV_LINKS.map(({ name, path }) => ({
      name,
      why: (matches: (text: string) => boolean) =>
        ON_PAGE[path]
          .filter(({ words }) => matches(words))
          .map(({ label }) => label)
          .join(', '),
      run: () => go(path),
    })),
    ...projects.map((p) => ({
      name: p.title,
      why: (matches: (text: string) => boolean) =>
        [...p.stack, p.kind].find(matches),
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
  const matches = (text: string) => text.toLowerCase().includes(needle);
  const found = options.flatMap((option) => {
    if (matches(option.name)) return [{ ...option, reason: undefined }];
    const reason = option.why?.(matches);
    return reason || matches(option.keywords ?? '')
      ? [{ ...option, reason }]
      : [];
  });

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
          className="mt-2 max-h-[60vh] overflow-y-auto"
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
                'flex min-h-11 cursor-pointer flex-wrap items-center gap-x-3 border-l-4 border-transparent px-3 pt-0.5 forced-colors:border-[Canvas]',
                i === selected &&
                  'border-ink bg-inset font-bold forced-colors:border-[Highlight]',
              )}
            >
              {option.name}{' '}
              {option.reason && (
                <span className="meta font-normal">{option.reason}</span>
              )}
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
