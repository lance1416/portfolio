import { Link } from 'react-router';
import { Desk } from '@/components/Desk';
import { ProjectRow } from '@/components/ProjectRow';
import { experienceData } from '@/data/experience';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { pageMeta } from '@/utils/meta';
import { formatPeriod } from '@/utils/months';

const description =
  'Software engineer in Oxford, UK. Co-founder and development lead of IQBank, a study platform with 379 users. TypeScript, Python, Rust and PostgreSQL.';

export const meta = () => [
  ...pageMeta({
    title: `${profile.name}, software engineer`,
    description,
    path: '/',
  }),
  {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role,
      url: profile.siteUrl,
      sameAs: Object.values(profile.links),
      alumniOf: ['University of Oxford', 'University of Toronto'],
    },
  },
];

export default function Home() {
  return (
    <>
      <header>
        <div className="bg-wall">
          <div className="container-page pt-8 md:pt-14">
            <h1 className="heading-home">
              {profile.name}, <br />
              software engineer
            </h1>
            <p className="lead mt-5 max-w-[44rem] md:mt-7">
              I co-founded IQBank, a study platform with 379 users, and lead the
              team that builds it. Before that I wrote most of the storage code
              for an operating system in Rust. MSc from Oxford.
            </p>
            <p className="meta mt-4">
              {profile.location}. TypeScript, Python, Rust, React, PostgreSQL
              and Docker.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 md:mt-8">
              <a href={profile.resumeUrl} className="btn">
                Download résumé
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="link inline-flex min-h-11 items-center font-bold"
              >
                Email me
              </a>
            </div>
            <div className="mt-8 md:mt-10">
              <Desk />
            </div>
          </div>
        </div>
        <div className="desk-edge" />
      </header>

      <section
        aria-labelledby="projects"
        className="container-page pt-14 md:pt-20"
      >
        <h2 id="projects" className="heading-section mb-6 md:mb-8">
          Projects
        </h2>
        <ul>
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} compact />
          ))}
        </ul>
        <p className="border-t border-rule pt-6">
          <Link
            to="/projects"
            viewTransition
            className="link inline-flex min-h-11 items-center font-bold"
          >
            See every project
          </Link>
        </p>
      </section>

      <section
        aria-labelledby="experience"
        className="container-page grid gap-x-8 gap-y-6 pt-20 md:grid-cols-12 md:pt-28"
      >
        <h2 id="experience" className="heading-section md:col-span-4">
          Experience
        </h2>
        <div className="md:col-span-8">
          <ul>
            {experienceData.map((job) => (
              <li
                key={job.id}
                className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-rule py-4 first:border-t-0 first:pt-0 md:first:pt-1"
              >
                <p>
                  <span className="font-bold">{job.company}</span>, {job.role}
                </p>
                <p className="meta">{formatPeriod(job.start, job.end)}</p>
              </li>
            ))}
          </ul>
          <Link
            to="/experience"
            viewTransition
            className="link mt-2 inline-flex min-h-11 items-center font-bold"
          >
            Read about each role
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="research"
        className="container-page grid gap-x-8 gap-y-6 pt-20 md:grid-cols-12 md:pt-28"
      >
        <h2 id="research" className="heading-section md:col-span-4">
          Research
        </h2>
        <div className="md:col-span-8">
          <p className="max-w-[60ch]">
            For my MSc at Oxford I studied whether rewriting a quantum circuit
            makes its errors easier to correct, and built the Python simulations
            to find out.
          </p>
          <Link
            to="/research"
            viewTransition
            className="link mt-2 inline-flex min-h-11 items-center font-bold"
          >
            See the dissertation and education
          </Link>
        </div>
      </section>
    </>
  );
}
