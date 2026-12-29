/** The site's pages after Home, in the order every menu lists them. */
export const NAV_LINKS = [
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
  { name: 'Research', path: '/research' },
] as const;

/** Apart from the others, so that phones show it beside the menu button. */
export const RESUME = { name: 'Résumé', path: '/resume' } as const;
