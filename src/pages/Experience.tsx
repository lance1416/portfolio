import { Link } from 'react-router';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { ObjectLinks } from '@/components/ObjectLinks';
import { PageTop } from '@/components/PageTop';
import { PixelScene } from '@/components/PixelScene';
import { experienceData, roleSpan } from '@/data/experience';
import { RESUME } from '@/data/navigation';
import { projectPath } from '@/data/projects';
import { useNow } from '@/hooks/useNow';
import {
  JOB_OBJECTS,
  JOBS_H,
  JOBS_LABEL,
  JOBS_W,
  jobsDesk,
} from '@/scene/jobs';
import { pageMeta } from '@/utils/meta';
import { formatDuration, formatPeriod } from '@/utils/months';

export const meta = () =>
  pageMeta({
    title: 'Experience of Sinan Li, software engineer',
    description:
      'Leading the team of 10+ developers behind IQBank, verification code at an AI research startup, and teaching web development at the University of Toronto.',
    path: '/experience',
  });

/** An object for each job, which leads down to it. */
function JobsDesk() {
  return (
    <div className="relative h-20 w-68.5 md:h-40 md:w-137 xl:h-50 xl:w-171.25">
      <PixelScene
        scene={jobsDesk}
        width={JOBS_W}
        height={JOBS_H}
        label={JOBS_LABEL}
        className="h-full w-full"
      />
      <ObjectLinks
        objects={JOB_OBJECTS}
        width={JOBS_W}
        height={JOBS_H}
        link={(id) => ({
          to: `#${id}`,
          name: experienceData.find((job) => job.id === id)?.company,
          // The router scrolls there, but leaves the focus behind.
          onClick: () => document.getElementById(id)?.focus(),
        })}
      />
    </div>
  );
}

export default function Experience() {
  const now = useNow();
  return (
    <>
      <PageTop title="Experience" object={<JobsDesk />}>
        <Link to={RESUME.path} viewTransition className="btn mt-7">
          Read my résumé
        </Link>
      </PageTop>

      <div className="container-page pt-12 md:pt-16">
        <ExperienceTimeline jobs={experienceData} now={now} />

        <ol>
          {experienceData.map((job) => {
            const [lead, ...bullets] = job.description;
            return (
              <li
                key={job.id}
                id={job.id}
                tabIndex={-1}
                className="grid gap-x-8 gap-y-4 border-t border-rule py-10 first:border-t-0 first:pt-0 md:grid-cols-12 md:py-14 md:first:border-t md:first:pt-14"
              >
                <div className="md:col-span-3">
                  <p className="font-bold">
                    {formatPeriod(job.start, job.end)}
                  </p>
                  <p className="meta">
                    {formatDuration(roleSpan(job, now).months)}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <h2 className="heading-section">{job.company}</h2>
                  <p className="mt-1 font-bold">{job.role}</p>
                  <p className="lead mt-5 max-w-[60ch]">{lead}</p>
                  <ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-5 marker:text-control">
                    {bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="meta mt-5">{job.skills.join(', ')}</p>
                  <p className="mt-2 flex flex-wrap gap-x-7">
                    {job.project && (
                      <Link
                        to={projectPath(job.project)}
                        viewTransition
                        className="link inline-flex min-h-11 items-center font-bold"
                      >
                        Read about my work on {job.company}
                      </Link>
                    )}
                    {job.link && (
                      <a
                        href={job.link}
                        className="link inline-flex min-h-11 items-center"
                      >
                        Visit {job.company}
                      </a>
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
