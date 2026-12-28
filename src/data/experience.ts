import { nowMonthPosition, toMonthIndex } from '@/utils/months';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  /** 'YYYY-MM', inclusive. */
  start: string;
  /** 'YYYY-MM', inclusive; omitted while the role is ongoing. */
  end?: string;
  link?: string;
  /** Id of the project page that says more. */
  project?: string;
  /** The first entry is the lead; the rest are bullets. */
  description: [lead: string, ...bullets: string[]];
  skills: string[];
  color: string;
}

/**
 * Month-index span of a role: `from` is the start of its first month, `to` the
 * end of its last month (or today, if ongoing). `months` counts whole months.
 */
export function roleSpan(item: ExperienceItem, now = nowMonthPosition()) {
  const from = toMonthIndex(item.start);
  const to = item.end ? toMonthIndex(item.end) + 1 : now;
  const months =
    (item.end ? toMonthIndex(item.end) : Math.floor(now)) - from + 1;
  return { from, to, months };
}
/** The current role first, then by end date. */
export const experienceData: ExperienceItem[] = [
  {
    id: 'iqbank',
    role: 'Co-founder and development lead',
    company: 'IQBank',
    start: '2025-04',
    link: 'https://iqbank.teach.cs.toronto.edu',
    project: 'iqbank',
    description: [
      'I lead the team of 10+ developers that builds and runs a study platform with 379 users, and I’m its largest code contributor.',
      'Cut the backend integration suite from 28 seconds to 1.3, then found and fixed two causes of flaky runs.',
      'Split the backend into modules with public interfaces, and made CI reject any change that crosses a boundary.',
      'Set up continuous integration and a release pipeline that publishes versioned Docker images.',
    ],
    skills: ['TypeScript', 'React', 'PostgreSQL', 'Docker', 'CI/CD'],
    color: '#3b5fb2',
  },
  {
    id: 'fabrial',
    role: 'Research Engineer, part-time',
    company: 'Fabrial Labs',
    start: '2026-06',
    end: '2026-08',
    link: 'https://www.fabrialcomputing.com/',
    description: [
      'Fixed-term work at an early-stage AI research startup, writing the Python that put new theory to the test.',
      'Worked with the research scientists every day to make each claim precise enough to check, then wrote the code that would confirm it or break it.',
      'Ran those checks against small neural networks and found counterexamples that sent the theory back for revision.',
    ],
    skills: ['Python', 'Verification', 'Machine learning'],
    color: '#5f6b7a',
  },
  {
    id: 'uoft-ta',
    role: 'Teaching assistant, Programming on the Web',
    company: 'University of Toronto',
    start: '2025-01',
    end: '2025-04',
    description: [
      'I owned one of the major assignments for a course of more than 300 students.',
      'Designed it with the professor, then wrote the spec, the rubric, the reference solution and the automated tests for a REST backend. Later terms have reused it.',
      'Held weekly office hours on front-end and back-end development, REST APIs and debugging.',
    ],
    skills: ['REST APIs', 'Automated testing', 'Technical writing'],
    color: '#a8662e',
  },
];
