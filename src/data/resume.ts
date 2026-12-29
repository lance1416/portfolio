/**
 * The résumé, word for word as in public/resume.pdf (resume.test.ts compares
 * them), except for the phone number, which only the PDF has.
 * `**` marks what's in bold.
 */
interface ResumeEntry {
  title: string;
  link?: string;
  /** What follows the title. */
  about?: string;
  detail: string;
  period: string;
  /** What kind of work it was, or where. */
  tag: string;
  bullets: string[];
}

interface ResumeSection {
  id: string;
  title: string;
  entries: ResumeEntry[];
}

export const resumeProfile =
  'Software engineer who takes features from user feedback to production. Co-founded IQBank, a study platform serving **379 users**: lead its **development team of 10+**, and as its largest code contributor set up its CI, cut its integration suite from 28 seconds to 1.3, and restructured its backend into enforced modules. Systems background in **Rust** kernel development. Oxford MSc in Advanced Computer Science.';

export const resumeSections: ResumeSection[] = [
  {
    id: 'experience',
    title: 'Experience',
    entries: [
      {
        title: 'IQBank',
        link: 'https://iqbank.teach.cs.toronto.edu',
        detail: 'Co-founder & Development Lead',
        period: 'Apr 2025–Present',
        tag: 'Backend + Full Feature Lifecycle',
        bullets: [
          'Built the study platform in **TypeScript**, React, and **PostgreSQL** for **379 users**. Remain its **largest code contributor** and run it in production on university infrastructure with **Docker** and **CI/CD pipelines**.',
          'Wrote the largest share of the **REST API**, built out the initial **PostgreSQL schema** from five tables to ten, and evolve it through SQL migrations.',
          'Set up continuous integration and the backend integration tests, then made that suite about **21 times faster** (28 to 1.3 seconds locally) by finding that password hashing in test fixtures dominated the run. The team’s tests, now more than 3,000, run on every pull request.',
          'When the faster suite began failing about one run in three, traced it to requests escaping the per-test transaction and to port collisions, fixed both, and added regression tests that reproduce each cause.',
          'Restructured the backend into **modules with explicit public interfaces** and a fixed dependency order; CI rejects any change that breaks the boundaries.',
          'Traced an intermittent server error to a **race condition** between two concurrent first reads of a profile, and fixed it.',
          'Lead the **development team of 10+**: interviews, onboarding, and coordination from the UK across Toronto working hours.',
        ],
      },
      {
        title: 'Fabrial Labs Ltd.',
        link: 'https://www.fabrialcomputing.com/',
        detail:
          'Research Engineer (Part-time, Fixed-term), Early-Stage AI Research Startup',
        period: 'Jun 2026–Aug 2026',
        tag: 'Python + Verification',
        bullets: [
          'Worked day to day with research scientists, talking each new claim through until it was precise enough to test, then writing the **Python** code that would confirm it or break it.',
          'Ran those tests against small neural networks and found counterexamples that sent the theory back for revision.',
        ],
      },
      {
        title: 'University of Toronto',
        detail: 'Teaching Assistant, CSC309: Programming on the Web',
        period: 'Jan 2025–Apr 2025',
        tag: 'Full-Stack + Testing',
        bullets: [
          'Owned a major assignment for **300+ students**: designed it with the professor, then wrote the spec, rubric, reference solution, and **automated test suite** for a **RESTful** backend, since reused in later terms.',
        ],
      },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    entries: [
      {
        title: 'CTWS',
        link: 'https://github.com/lance1416/ctws',
        about: 'Self-Hosted Personal Workspace',
        detail: 'Sole developer; open source',
        period: 'Sep 2026–Present',
        tag: 'Full-Stack TypeScript',
        bullets: [
          'Designed and built a workspace linking one person’s tasks, meetings, people, and notes: a **React** app and a **Fastify** API over **PostgreSQL**, with 58 releases in under three months.',
          'Made a missing workspace filter a compile-time error with a branded type, and guarded server-side link fetching against requests into the private network (SSRF).',
          'Docker images are published only after that commit passes type checks, unit tests, and a **Playwright** suite.',
        ],
      },
      {
        title: 'KidneyOS',
        link: 'https://github.com/KidneyOS/KidneyOS',
        about: 'Teaching Operating System in Rust',
        detail:
          'University of Toronto, supervised by Professor Kuei Sun; continued independently in 2026',
        period: '2024, 2026',
        tag: 'Rust + Systems',
        bullets: [
          'Principal author of the **storage subsystem** in a from-scratch kernel built by eight people: an **ATA driver** whose interrupt handlers wake semaphore-blocked threads, and a **block-device layer** that hides hardware from the filesystem.',
          'Added a kernel test runner (2026, in my own fork) for code that ordinary unit tests cannot reach, such as context switches and paging, and ran it in CI under the QEMU emulator.',
        ],
      },
      {
        title: 'Evogami',
        link: 'https://tenfold-games.itch.io/evogami',
        about: '3D Puzzle Platformer',
        detail: 'University of Toronto and Sheridan College',
        period: '2024',
        tag: 'C# + Team Leadership',
        bullets: [
          '**Programming Lead** on a 12-person team of computer science, art, and music students shipping an original Unity game for Windows and macOS; wrote over **90% of the C# gameplay code**.',
        ],
      },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    entries: [
      {
        title: 'University of Oxford',
        detail: 'MSc in Advanced Computer Science',
        period: '2025–2026',
        tag: 'Oxford, United Kingdom',
        bullets: [
          'Dissertation on quantum error decoding: built the **Python** simulation and data-analysis pipeline and compared two circuit designs over 100,000 simulated runs each per noise setting.',
          'Areas: Databases, formal verification, uncertainty in deep learning, geometric deep learning, quantum computing.',
        ],
      },
      {
        title: 'University of Toronto',
        detail:
          'Bachelor of Science, Computer Science Specialist; Mathematics Minor',
        period: '2021–2025',
        tag: 'Toronto, ON, Canada',
        bullets: [
          'Graduated with **High Distinction**; Dean’s List Scholar (2021–2025).',
          'Areas: Software design, operating systems, web development, machine learning.',
        ],
      },
    ],
  },
];

export const resumeSkills: [area: string, skills: string][] = [
  [
    'Languages',
    'TypeScript/JavaScript, Python, Rust, SQL, Java, C#, C/C++, Bash',
  ],
  [
    'Backend & Web',
    'Node.js, Express.js, Fastify, REST APIs, PostgreSQL (schema design, migrations), Prisma, Drizzle, React',
  ],
  [
    'Testing',
    'Vitest, Playwright, Supertest, pytest, JUnit; unit, integration, and end-to-end testing',
  ],
  [
    'DevOps & Tools',
    'Docker, CI/CD (GitHub Actions, Gitea Actions), Git, Linux, QEMU',
  ],
  ['Systems', 'Concurrency, operating systems, device drivers, x86'],
];
