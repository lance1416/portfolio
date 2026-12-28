import { ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { BarChart } from '@/components/BarChart';
import { PageTop } from '@/components/PageTop';
import { PetCat } from '@/components/PetCat';
import { PixelScene } from '@/components/PixelScene';
import { ProjectImage } from '@/components/ProjectImage';
import { StorageStack } from '@/components/StorageStack';
import {
  type Project as ProjectData,
  projectPath,
  projects,
} from '@/data/projects';
import { useDoor } from '@/hooks/useDoor';
import { OBJECTS } from '@/scene/objects';
import { cn } from '@/utils/cn';
import { pageMeta } from '@/utils/meta';

/** The project at an address (routes.ts makes one route per project). */
const find = (pathname: string) =>
  projects.find((p) => projectPath(p.id) === pathname.replace(/\/$/, ''));

/** "3D puzzle platformer" keeps its D, "Teaching" loses its capital. */
const inSentence = (kind: string) =>
  kind.charAt(0).toLowerCase() + kind.slice(1);

export const meta = ({ location }: { location: { pathname: string } }) => {
  const project = find(location.pathname);
  if (!project) return [];
  return pageMeta({
    title: `${project.title}: ${inSentence(project.kind)} by Sinan Li`,
    description: project.summary,
    path: projectPath(project.id),
    image: project.id,
  });
};

/**
 * A project's object, standing on the desk at the top of its page, with the
 * cat if it's there.
 */
function DeskObject({ id, style }: { id: string; style: React.CSSProperties }) {
  const object = OBJECTS[id]?.page;
  if (!object) return null;
  const { scene, w, h, scale, cat } = object;
  const [small, large] = scale;
  return (
    <div
      style={
        {
          ...style,
          '--w': `${w * small}px`,
          '--h': `${h * small}px`,
          '--md-w': `${w * large}px`,
          '--md-h': `${h * large}px`,
        } as React.CSSProperties
      }
      className="relative h-(--h) w-(--w) md:h-(--md-h) md:w-(--md-w)"
    >
      <PixelScene
        scene={scene}
        width={w}
        height={h}
        className="h-full w-full"
      />
      {cat && <PetCat spot={cat.spot} box={cat.box} sceneW={w} sceneH={h} />}
    </div>
  );
}

/** The way back to the cabinet, at both ends of the page. */
const AllProjects = ({ from }: { from: string }) => (
  <Link
    to="/projects"
    state={{ from }}
    viewTransition
    // The cabinet scrolls to the project's shelf instead.
    preventScrollReset
    className="link inline-flex min-h-11 items-center gap-2 font-bold"
  >
    <ArrowLeft aria-hidden size={20} className="-mt-0.5 shrink-0" />
    All projects
  </Link>
);

/** The end of the page: the next project's object, framed, and the way back. */
function NextProject({
  project,
  from,
}: {
  project: ProjectData;
  from: string;
}) {
  const object = OBJECTS[project.id];
  return (
    <nav
      aria-label="More projects"
      className="mt-20 flex flex-col gap-x-10 gap-y-6 border-t border-rule pt-10 md:mt-28 md:flex-row md:items-end md:justify-between"
    >
      <div className="group relative flex flex-col gap-x-10 gap-y-6 sm:flex-row sm:items-center">
        {object && (
          <div className="frame sm:w-80 sm:shrink-0">
            <div
              className={cn(
                'flex h-44 items-end justify-center overflow-hidden',
                object.lining,
              )}
            >
              <PixelScene
                scene={object.scene}
                width={object.w}
                height={object.h}
                className={object.h > 20 ? 'h-40 w-auto' : 'h-24 w-auto'}
              />
            </div>
            <div className="desk-edge shelf-edge" />
          </div>
        )}
        <div>
          <p className="meta">Next project</p>
          <Link
            to={projectPath(project.id)}
            viewTransition
            className="heading-section mt-1 inline-block underline decoration-2 underline-offset-6 group-hover:decoration-4 after:absolute after:inset-0"
          >
            {project.title}
          </Link>
          <p className="mt-2">{project.kind}</p>
        </div>
      </div>
      <div className="shrink-0">
        <AllProjects from={from} />
      </div>
    </nav>
  );
}

export default function Project() {
  const project = find(useLocation().pathname);
  const door = useDoor('/projects');
  if (!project) return null;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const facts = [
    ['Role', project.role],
    ...(project.team ? [['Team', project.team]] : []),
    ['When', project.period],
    ['Built with', project.stack.join(', ')],
  ];

  return (
    <article>
      <PageTop
        title={project.title}
        back={<AllProjects from={project.id} />}
        lined={{
          className: OBJECTS[project.id]?.lining,
          style: door.lining,
          words: door.words,
        }}
        object={<DeskObject id={project.id} style={door.object} />}
      >
        <p className="lead mt-5">{project.summary}</p>
        <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          {project.links.map(({ label, url }, i) => (
            <li key={url}>
              <a
                href={url}
                className={
                  i === 0
                    ? 'btn'
                    : 'link inline-flex min-h-11 items-center font-bold'
                }
              >
                {label}
              </a>
            </li>
          ))}
          {project.codeNote && <li className="meta">{project.codeNote}</li>}
        </ul>
      </PageTop>

      <div className="container-page pt-10 md:pt-14">
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([term, detail]) => (
            <div key={term}>
              <dt className="meta">{term}</dt>
              <dd className="font-bold">{detail}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 md:mt-14">
          {project.image ? (
            <div className="frame">
              <ProjectImage
                id={project.id}
                image={project.image}
                sizes="(min-width: 1248px) 1120px, 90vw"
                eager
                className="h-auto w-full"
              />
            </div>
          ) : (
            <StorageStack />
          )}
        </div>

        {project.sections.map(({ heading, body, code, chart }) => (
          <section
            key={heading}
            className="grid gap-x-8 gap-y-4 pt-14 md:grid-cols-12 md:pt-20"
          >
            <h2 className="heading-section md:col-span-4">{heading}</h2>
            <div className="min-w-0 space-y-5 md:col-span-8">
              {body.map((paragraph) => (
                <p key={paragraph} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
              {chart && <BarChart {...chart} />}
              {code && (
                <figure>
                  {/* biome-ignore lint/a11y/noNoninteractiveTabindex: so the keyboard can scroll it sideways */}
                  <pre tabIndex={0} className="overflow-x-auto bg-inset p-5">
                    <code className="font-mono text-meta">{code.text}</code>
                  </pre>
                  <figcaption className="meta mt-3">{code.caption}</figcaption>
                </figure>
              )}
            </div>
          </section>
        ))}

        <NextProject project={next} from={project.id} />
      </div>
    </article>
  );
}
