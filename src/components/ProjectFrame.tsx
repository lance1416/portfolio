import { Link } from 'react-router';
import { PixelScene } from '@/components/PixelScene';
import { ProjectImage } from '@/components/ProjectImage';
import { type Project, projectPath } from '@/data/projects';
import { DISK_H, DISK_W, hardDisk } from '@/scene/hardDisk';
import { raise } from '@/scene/workbench';
import { cn } from '@/utils/cn';

/** Where each frame hangs from lg up: big and small by turns, unevenly. */
const PLACES = [
  { li: 'lg:col-span-7', picture: '' },
  { li: 'lg:col-span-4 lg:col-start-9 lg:mt-28', picture: '' },
  { li: 'lg:col-span-4 lg:mt-4', picture: '' },
  { li: 'lg:col-span-7 lg:col-start-6 lg:mt-14', picture: 'lg:aspect-2/1' },
];

/** A project as a framed picture. All of it is a click target for its link. */
function ProjectFrame({
  project,
  place,
}: {
  project: Project;
  place: (typeof PLACES)[number];
}) {
  const picture = project.images?.[0];
  const shape = cn('aspect-16/10', place.picture);
  const large = place.li.includes('span-7');
  return (
    <li className={cn('group relative', place.li)}>
      <div className="frame">
        {picture ? (
          <ProjectImage
            id={project.id}
            image={picture}
            sizes={`(min-width: 1248px) ${large ? 626 : 331}px, (min-width: 1024px) ${large ? 52 : 26}vw, (min-width: 768px) 42vw, 88vw`}
            className={cn('w-full object-cover object-top', shape)}
          />
        ) : (
          // No screenshot would say much about a kernel: its object stands in,
          // on its own piece of the desk.
          <div
            className={cn(
              'flex flex-col items-center justify-end overflow-hidden bg-wall',
              shape,
            )}
          >
            <PixelScene
              scene={hardDisk}
              width={DISK_W}
              height={DISK_H}
              // 6× or 7× where it's narrow, 8× elsewhere.
              className="h-24 w-57 min-[24.375rem]:h-32 min-[24.375rem]:w-76 md:h-28 md:w-66.5 lg:h-24 lg:w-57 xl:h-32 xl:w-76"
            />
            <div className="desk-edge w-full shrink-0" />
          </div>
        )}
      </div>
      <h3 className="heading-item mt-5">
        <Link
          to={projectPath(project.id)}
          viewTransition
          onMouseEnter={() => raise(project.id)}
          onMouseLeave={() => raise(null)}
          onFocus={() => raise(project.id)}
          onBlur={() => raise(null)}
          className="underline decoration-2 underline-offset-4 group-hover:decoration-4 after:absolute after:inset-0"
        >
          {project.title}
        </Link>
      </h3>
      <p className="meta mt-1">
        {project.kind}, {project.period}
      </p>
      <p className="mt-3 max-w-[52ch]">{project.blurb}</p>
      <p className="meta mt-3">{project.stack.join(', ')}</p>
    </li>
  );
}

/** The best projects, hung on the wall. */
export function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid items-start gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-12">
      {PLACES.map((place, i) => {
        const project = projects[i];
        return (
          project && (
            <ProjectFrame key={project.id} project={project} place={place} />
          )
        );
      })}
    </ul>
  );
}
