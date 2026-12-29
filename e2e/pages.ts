export const PROJECTS = {
  '/projects/iqbank': 'IQBank',
  '/projects/ctws': 'CTWS',
  '/projects/kidneyos': 'KidneyOS',
  '/projects/evogami': 'Evogami',
};

/** Every address and its title on the page. */
export const PAGES = {
  '/': 'Sinan Li, software engineer',
  '/projects': 'Projects',
  ...PROJECTS,
  '/experience': 'Experience',
  '/research': 'Research and education',
  '/resume': 'Résumé',
};

export const ALL = Object.keys({ ...PAGES, '/nope': '' });
