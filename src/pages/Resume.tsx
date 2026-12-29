import type { ReactNode } from 'react';
import { PixelIcon } from '@/components/PixelIcon';
import { profile } from '@/data/profile';
import { resumeProfile, resumeSections, resumeSkills } from '@/data/resume';
import { pageMeta } from '@/utils/meta';

export const meta = () =>
  pageMeta({
    title: 'Résumé of Sinan Li, software engineer',
    description:
      'Software engineer in Oxford, UK: experience, projects, education and technical skills, to read here or download as a PDF.',
    path: '/resume',
  });

const PIN = ['.###.', '#####', '#####', '#####', '.###.'];

/** Text with its `**bold**` parts in bold. */
const rich = (text: string) =>
  text
    .split('**')
    .map((part, i) => (i % 2 ? <strong key={part}>{part}</strong> : part));

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="mt-10 border-t-2 border-ink pt-5 md:mt-12"
    >
      <h2 id={id} className="heading-item mb-5">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** The résumé: a sheet of paper, pinned to the wall. */
export default function Resume() {
  const contacts = [
    [profile.email, `mailto:${profile.email}`],
    ['linkedin.com/in/sinanli', profile.links.linkedin],
    ['github.com/lance1416', profile.links.github],
  ];
  return (
    <div className="wall-page bg-wall">
      <div className="container-page grid gap-x-8 gap-y-8 pt-10 md:pt-16 lg:grid-cols-12">
        <div className="no-print lg:col-span-3">
          <div className="lg:sticky lg:top-10">
            <h1 className="heading-page">Résumé</h1>
            <a
              href={profile.resumeUrl}
              download="Sinan-Li-resume.pdf"
              className="btn mt-6"
            >
              Download PDF
            </a>
          </div>
        </div>

        <article
          aria-label={`Résumé of ${profile.name}`}
          className="relative border border-rule bg-page px-5 pt-12 pb-10 max-md:-mx-2 md:px-12 md:pt-16 md:pb-14 lg:col-span-9 print:border-0 print:p-0"
        >
          <PixelIcon
            bitmap={PIN}
            className="no-print absolute top-3 left-1/2 size-5 -translate-x-1/2 text-brass"
          />
          <p className="heading-section">{profile.name}</p>
          <ul className="mt-2 flex flex-wrap items-center gap-x-6">
            <li>{profile.location}</li>
            {contacts.map(([name, href]) => (
              <li key={name}>
                <a
                  href={href}
                  className="link inline-flex min-h-11 items-center"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <p className="lead mt-5 max-w-[62ch]">{rich(resumeProfile)}</p>

          {resumeSections.map(({ id, title, entries }) => (
            <Section key={id} id={id} title={title}>
              <div className="space-y-9">
                {entries.map((entry) => (
                  <div key={entry.title + entry.period}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                      <h3 className="text-lead font-bold">
                        {entry.link ? (
                          <a href={entry.link} className="link">
                            {entry.title}
                          </a>
                        ) : (
                          entry.title
                        )}
                        {entry.about && `: ${entry.about}`}
                      </h3>
                      <p className="font-bold tabular-nums">{entry.period}</p>
                    </div>
                    <div className="meta flex flex-wrap items-baseline justify-between gap-x-6">
                      <p>{entry.detail}</p>
                      <p>{entry.tag}</p>
                    </div>
                    <ul className="mt-3 max-w-[72ch] list-disc space-y-1.5 pl-5 marker:text-control">
                      {entry.bullets.map((bullet) => (
                        <li key={bullet}>{rich(bullet)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>
          ))}

          <Section id="skills" title="Technical skills">
            <dl className="grid gap-x-6 md:grid-cols-[max-content_1fr] md:gap-y-2">
              {resumeSkills.map(([area, skills]) => (
                <div key={area} className="contents">
                  <dt className="font-bold">{area}</dt>
                  <dd className="max-md:mb-3">{skills}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </article>
      </div>
    </div>
  );
}
