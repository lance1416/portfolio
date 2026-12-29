interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectImage {
  /** `public/projects/${name}-${width}.webp`, one file per width, ascending. */
  name: string;
  widths: number[];
  /** Height of the widest file. */
  height: number;
  alt: string;
  /** What it shows, in a line, under the frame. */
  caption: string;
}

export interface Chart {
  caption: string;
  /** Drawn to scale, against the largest. */
  bars: { label: string; value: number; unit: string }[];
}

export interface Track {
  /** `public/audio/${file}.m4a` */
  file: string;
  title: string;
  /** Where it's heard. */
  where: string;
  seconds: number;
}

interface CaseSection {
  heading: string;
  body: string[];
  code?: { caption: string; lang: 'ts' | 'rust'; text: string };
  chart?: Chart;
  tracks?: Track[];
  /** The drawing of KidneyOS's storage stack. */
  storageStack?: true;
}

export interface Project {
  /** The slug: `/projects/${id}`. */
  id: string;
  title: string;
  /** What it is, in a few words. */
  kind: string;
  /** The summary, cut short for Home. */
  blurb: string;
  /** What was done and what came of it, in a sentence or two. */
  summary: string;
  role: string;
  /** Omitted when it was just me. */
  team?: string;
  period: string;
  stack: string[];
  links: ProjectLink[];
  /** Why there's no code link, when there isn't one. */
  codeNote?: string;
  /** The first is the one on Home, unless the project's object stands in. */
  images: ProjectImage[];
  objectOnHome?: true;
  sections: CaseSection[];
}

/**
 * Best first: the first four hang on Home, and all of them stand in the
 * cabinet. Each needs an object too, in `src/scene/objects.ts`.
 */
export const projects: Project[] = [
  {
    id: 'iqbank',
    title: 'IQBank',
    kind: 'Course study platform',
    blurb:
      'A platform where students work through past exam questions and discuss them. I co-founded it and lead its team. It has 379 users.',
    summary:
      'A platform where students work through past exam questions and discuss them. I co-founded it, lead its development team and am its largest code contributor. It has 379 users.',
    role: 'Co-founder and development lead',
    team: '10+ developers',
    period: 'Apr 2025 to now',
    stack: ['TypeScript', 'React', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
    links: [
      { label: 'Visit IQBank', url: 'https://iqbank.teach.cs.toronto.edu' },
    ],
    codeNote: 'The code is private.',
    images: [
      {
        name: 'iqbank-course',
        widths: [640, 1280, 2160],
        height: 1345,
        alt: 'A course in IQBank, with its hot questions in a row, and its questions listed by topic below',
        caption:
          'A course’s page: its busiest questions, then all of them by topic',
      },
      {
        name: 'iqbank',
        widths: [640, 1280, 2160],
        height: 1345,
        alt: 'IQBank showing a past exam on the left and students’ discussion threads about it on the right',
        caption: 'A past exam, with the discussion of its questions beside it',
      },
      {
        name: 'iqbank-create',
        widths: [640, 1280, 2160],
        height: 1345,
        alt: 'An exam in IQBank with a numbered marker on each part, and the list of questions made from them',
        caption: 'Turning an exam into questions, marked on its own pages',
      },
    ],
    sections: [
      {
        heading: 'What I do on it',
        body: [
          'I wrote the largest share of the REST API, built out the first PostgreSQL schema from five tables to ten, and set up the continuous integration and the release pipeline. The platform runs in production on university servers.',
          'I also run the team: interviews, onboarding, and turning what students tell us into a roadmap. I work from the UK and most of the team is in Toronto, so I plan around Toronto’s working hours.',
        ],
      },
      {
        heading: 'Making the tests fast',
        body: [
          'The backend integration suite took 28 seconds, and most of that wasn’t spent testing. Every test created about six users and logged each one in, and each login ran a deliberately slow password hash.',
          'I made the hash cheap in tests only, and issued session cookies directly instead of logging in over HTTP. The login tests still go through the real flow. The same 171 tests then ran in 1.3 seconds, with no change to production behaviour.',
        ],
        chart: {
          caption: 'Time to run the same 171 backend integration tests',
          bars: [
            { label: 'Before', value: 28, unit: 'seconds' },
            { label: 'After', value: 1.3, unit: 'seconds' },
          ],
        },
      },
      {
        heading: 'Then making them trustworthy',
        body: [
          'My faster setup had a fault of its own: about one full run in three failed, with errors that made no sense. There were two causes.',
          'Each test runs in a database transaction that rolls back, tracked through Node’s async context. File uploads lost that context when the body arrived late, so those requests quietly used the real database, where the test’s data didn’t exist. Separately, macOS sometimes gave the test server a port that another program was already using on localhost. One of our “responses” had come from a Logitech service.',
          'I fixed both and added regression tests that reproduce each failure every time. The team’s suite has since grown past 3,000 tests, and it runs on every pull request.',
        ],
      },
      {
        heading: 'Keeping a growing backend in order',
        body: [
          'As the team grew, features started reaching into each other’s internals. I regrouped the backend into modules that can only be used through a public interface, in a fixed order, so no two modules can depend on each other. Where a dependency has to point the other way, one side declares an interface and the other implements it.',
          'A written rule wouldn’t have lasted, so the linter checks it. A change that crosses a boundary fails CI.',
        ],
      },
    ],
  },
  {
    id: 'ctws',
    title: 'CTWS',
    kind: 'Self-hosted personal workspace',
    blurb:
      'Tasks, meetings, people, notes and reading that all link to each other. I’ve shipped more than 50 releases in under three months.',
    summary:
      'A workspace for one person, where tasks, meetings, people, notes and reading all link to each other. I designed and built all of it, and shipped more than 50 releases in under three months.',
    role: 'Sole developer',
    period: 'Sep 2026 to now',
    stack: [
      'TypeScript',
      'React',
      'Fastify',
      'PostgreSQL',
      'Drizzle',
      'Docker',
    ],
    links: [{ label: 'View code', url: 'https://github.com/lance1416/ctws' }],
    images: [
      {
        name: 'ctws-person',
        widths: [640, 1280, 2304],
        height: 1440,
        alt: 'A person’s page in CTWS, with contact details, a birthday, meetings, tasks, reading and a timeline',
        caption: 'A person’s page: their meetings, tasks and birthday',
      },
      {
        name: 'ctws-board',
        widths: [640, 1280, 2304],
        height: 1440,
        alt: 'A job hunt in CTWS as a board, with columns for applied, phone screen and onsite',
        caption: 'A job hunt as a board, by stage',
      },
      {
        name: 'ctws',
        widths: [640, 1280, 2304],
        height: 1440,
        alt: 'A note open in CTWS, with a linked person, a checklist, a table and a code block, and the list of notes beside it',
        caption: 'A note, with the person it mentions linked',
      },
      {
        name: 'ctws-search',
        widths: [640, 1280, 2304],
        height: 1440,
        alt: 'Search in CTWS for “stripe”, finding an organisation, a task, a meeting and a message',
        caption: 'Search, across everything at once',
      },
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'I had several unrelated things going at once, and the only thing they had in common was me. Tools built for teams spend their space on assigning and approving. I wanted one place where a meeting knows its people, a person’s page shows every note that mentions them, and a task knows what it’s waiting for.',
        ],
      },
      {
        heading: 'An editor that reads like the page',
        body: [
          'Notes are Markdown, but you rarely see the marks. The line you’re typing on shows its source, and everything else is already set: headings, checkboxes, tables, code and maths. Text never changes size as the cursor moves, so nothing jumps.',
          'What to show is worked out from the text and the cursor alone, so most of it can be tested without a browser.',
        ],
      },
      {
        heading: 'Making a missing filter a type error',
        body: [
          'One server can hold several accounts, and nobody should ever see another person’s data. Every row belongs to a workspace, and forgetting that filter in one query would be enough to leak it. Reviewing for it by eye doesn’t scale, so I made it a matter of types. A query’s conditions are only accepted after a Scope, and only one file can create one.',
        ],
        code: {
          caption: 'From apps/api/src/platform/db/scope.ts',
          lang: 'ts',
          text: `declare const confined: unique symbol

export type Scope = SQL & { readonly [confined]: true }

/** The scope and a query's own conditions, all of which must hold. */
export const within = (scope: Scope, ...conditions: (SQL | undefined)[]): SQL =>
  and(scope, ...conditions)!`,
        },
      },
      {
        heading: 'Fetching links safely',
        body: [
          'Paste a link and the server fetches its title. That makes the server a way into the private network it sits on, one redirect away from any page. So every address a name resolves to is checked, on every redirect, and the connection goes to the address that was checked. Resolving the name a second time can’t swap in a different one.',
        ],
      },
      {
        heading: 'Meetings that stay at nine',
        body: [
          'A weekly 09:00 in Toronto should stay at 09:00 when the clocks change. Storing the moment in UTC gets that wrong twice a year, so a series is stored as a local time and a time zone, and each meeting is worked out from those.',
        ],
      },
      {
        heading: 'Birthdays in two calendars',
        body: [
          'Some of the people I know keep their birthday by the lunar calendar, so it lands on a different day each year. Some are born in a leap month, which most years don’t have. CTWS finds the next one, and when a year has no such day it picks an earlier one and says why.',
        ],
      },
      {
        heading: 'How it ships',
        body: [
          'Every push runs type checks, unit tests and a Playwright suite, more than 3,000 tests in all. A Docker image is only published once those have passed on that exact commit.',
        ],
      },
    ],
  },
  {
    id: 'kidneyos',
    title: 'KidneyOS',
    kind: 'Teaching operating system in Rust',
    blurb:
      'A kernel written from scratch. I was the main author of its storage code and wrote its keyboard driver.',
    summary:
      'A kernel written from scratch in Rust for teaching operating systems. In 2024 I was the main author of its storage code and wrote its keyboard driver. In 2026 I moved it to 64-bit in my own fork, and rebuilt much of what I found on the way.',
    role: 'Storage and driver author in 2024; sole developer of the 2026 fork',
    team: '8 people in 2024, supervised by Professor Kuei Sun',
    period: '2024, and again in 2026',
    stack: ['Rust', 'x86 assembly', 'QEMU', 'GitHub Actions'],
    links: [
      { label: 'View code', url: 'https://github.com/KidneyOS/KidneyOS' },
      {
        label: 'View my 2026 fork',
        url: 'https://github.com/lance1416/KidneyOS',
      },
      { label: 'Read the docs', url: 'https://lance1416.github.io/KidneyOS/' },
    ],
    images: [
      {
        name: 'kidneyos-boot',
        widths: [720, 1440, 2160],
        height: 1200,
        alt: 'KidneyOS’s startup messages, white on black: memory protections on, the root filesystem mounted, a 49 MiB disk found with two partitions, then the shell’s prompt',
        caption:
          'Starting up: the disk driver finds two partitions, then the shell opens',
      },
      {
        name: 'kidneyos-tests',
        widths: [720, 1440, 2160],
        height: 1200,
        alt: 'KidneyOS running its own tests, each named and marked ok, and ending with “passed (22 tests)”',
        caption: 'The kernel running its own tests: all 22 pass',
      },
    ],
    // Its pictures are only text, too small to read there.
    objectOnHome: true,
    sections: [
      {
        heading: 'The storage stack',
        storageStack: true,
        body: [
          'I wrote most of what sits between the filesystem and the disk. The ATA driver starts a transfer and puts the calling thread to sleep on a semaphore, and the disk’s interrupt wakes it. While one thread waits for the disk, the others keep running.',
          'Above it is a block layer that hides which hardware a sector comes from, so the filesystem only ever asks for a numbered block. It also reads the partition table at boot and registers each partition as a device of its own.',
          'Coming back two years later, I found the weak spot in my own driver: it waited for the disk’s interrupt with no time limit, so one lost interrupt would have left a thread asleep for good. Now every wait has a deadline, and a disk that stops answering gives an error.',
        ],
      },
      {
        heading: 'Moving to 64-bit',
        body: [
          'The original kernel ran on 32-bit x86. In my fork it starts in 64-bit mode with its own boot code, page tables and interrupt handling, and runs 64-bit programs. I kept both versions building until the new one could run everything, then removed the old one.',
        ],
      },
      {
        heading: 'Keeping the kernel out of programs’ memory',
        body: [
          'A kernel that follows a bad pointer from a program can be tricked into reading or running the wrong thing. So the processor now blocks the kernel from running a program’s code at all, and from touching its data outside two small copying functions. Two tests break those rules on purpose, and pass only if the kernel stops.',
        ],
      },
      {
        heading: 'Testing code that needs a real kernel',
        body: [
          'Ordinary unit tests can’t reach a context switch or a page table. In my own fork I added a small test runner that lives in the kernel: a macro registers each test, the linker collects them into one list, and a kernel thread runs them in order.',
          'The emulator then exits with a code that says pass or fail, chosen so it can’t be confused with the emulator’s own errors. CI runs the same tests.',
        ],
        code: {
          caption:
            'A test that needs a real timer interrupt, from kernel/src/arch/x86_64/ktests.rs',
          lang: 'rust',
          text: `kernel_test! {
    /// The timer interrupt counts ticks, and wakes a sleeping thread at its
    /// deadline.
    fn timer_wakes_sleeper() {
        const SLEEP_TICKS: u32 = 3;
        let start = timer::ticks();
        timer::sleep(timer::TIMER_INTERRUPT_INTERVAL * SLEEP_TICKS);
        let slept = timer::ticks() - start;
        assert!(
            slept >= u64::from(SLEEP_TICKS),
            "woke after {slept} ticks, before the {SLEEP_TICKS} it slept for"
        );
        // Sleeping a zero duration doesn't block.
        timer::sleep(Duration::ZERO);
    }
}`,
        },
      },
    ],
  },
  {
    id: 'evogami',
    title: 'Evogami',
    kind: '3D puzzle platformer',
    blurb:
      'A game about a sheet of paper that folds itself into other shapes. I led the programming on a team of 12.',
    summary:
      'An original game about a sheet of paper that folds itself into a frog, a crab and a ninja star, made by a team of 12 across two schools. I led the programming and wrote over 90% of its C# code.',
    role: 'Programming lead',
    team: '12 people, University of Toronto and Sheridan College',
    period: '2024',
    stack: ['C#', 'Unity'],
    links: [
      {
        label: 'Play on itch.io',
        url: 'https://tenfold-games.itch.io/evogami',
      },
      { label: 'View code', url: 'https://github.com/TenFold-Games/EVOGAMI' },
    ],
    images: [
      {
        name: 'evogami-title',
        widths: [640, 1280, 2240],
        height: 1260,
        alt: 'Evogami’s title screen, with its name in folded paper letters, paper cranes on strings, and a menu on a purple star',
        caption: 'The title screen',
      },
      {
        name: 'evogami-frog',
        widths: [640, 1280, 2240],
        height: 1260,
        alt: 'The paper frog in Evogami on the floor of a tall bedroom, with none of ten cranes found',
        caption: 'The frog, at the start of the room',
      },
      {
        name: 'evogami',
        widths: [640, 1280, 2240],
        height: 1260,
        alt: 'The paper crab in Evogami, seen from behind on a desk with a red cup, with two of ten cranes found and the button for folding',
        caption: 'The crab, with the button for folding',
      },
      {
        name: 'evogami-star',
        widths: [640, 1280, 2240],
        height: 1260,
        alt: 'The paper ninja star in Evogami on the rim of a red hanging lantern, with nine of ten cranes found',
        caption: 'The ninja star, up among the lanterns',
      },
    ],
    sections: [
      {
        heading: 'How folding works',
        body: [
          'You change shape by folding. Each form has its own three moves: up, down, left makes the frog. The code checks every move as it comes in, so a wrong fold is caught at once, and a form you haven’t found yet won’t fold.',
          'Each shape solves a different kind of puzzle. The frog pulls things closer with its tongue, the crab snips string, and the ninja star flies from wall to wall.',
        ],
      },
      {
        heading: 'The music',
        body: [
          'Lyndon Kwan and Grey Le composed the game’s two themes and designed its sounds.',
        ],
        tracks: [
          {
            file: 'evogami-menu',
            title: 'Menu theme',
            where: 'On the title screen, and in the opening and the ending',
            seconds: 60,
          },
          {
            file: 'evogami-level',
            title: 'Level theme',
            where: 'While you explore the room',
            seconds: 99,
          },
        ],
      },
      {
        heading: 'What I built',
        body: [
          'Each form is a state with its own movement, so adding a shape doesn’t mean rewriting the others. Around that I wrote the character movement with ground and wall detection, most of the interface, and one input layer for keyboard, mouse, and Xbox and PlayStation controllers.',
        ],
      },
      {
        heading: 'Working across disciplines',
        body: [
          'The team was computer scientists, artists and musicians. I directed the programming and worked out with the design and audio groups what each idea would cost to build. We shipped on Windows and macOS.',
        ],
      },
    ],
  },
];

export const projectPath = (id: string) => `/projects/${id}`;

export interface SmallProject {
  title: string;
  year: string;
  description: string;
  stack: string[];
  link?: ProjectLink;
}

/** Work worth a mention but not a page. */
export const smallProjects: SmallProject[] = [
  {
    title: 'Fault-tolerant job runner',
    year: '2026',
    description:
      'Runs long, memory-hungry analysis jobs. A supervisor stops a job that runs away, finds the item that hung and carries on without it; untrusted code runs in a container with no network. Private.',
    stack: ['Python', 'pytest', 'Docker'],
  },
  {
    title: 'PetPal',
    year: '2023',
    description:
      'A pet adoption site by a team of four. I built the notifications service and the moderation pages.',
    stack: ['Python', 'Django', 'React'],
    link: {
      label: 'View PetPal code',
      url: 'https://github.com/lance1416/CSC309-Group-Project',
    },
  },
  {
    title: 'UofTinder',
    year: '2022',
    description:
      'An Android app by a team of eight. I was the largest code contributor, built the chat, and got the tests running on every push.',
    stack: ['Java', 'Android', 'JUnit'],
    link: {
      label: 'View UofTinder code',
      url: 'https://github.com/CSC207-2022F-UofT/UofTinder',
    },
  },
];
