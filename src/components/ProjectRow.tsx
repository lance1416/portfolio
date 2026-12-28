import { Link } from 'react-router';
import { PixelScene } from '@/components/PixelScene';
import { ProjectImage } from '@/components/ProjectImage';
import { type Project, projectPath } from '@/data/projects';
import { DISK_H, DISK_W, hardDisk } from '@/scene/hardDisk';
import { raise } from '@/scene/workbench';
import { cn } from '@/utils/cn';

/**
 * A project in a list. The whole row is a click target for its one link.
 * `compact` has a smaller picture and less air, for a list among other things.
 */
export function ProjectRow({
  project,
  compact,
}: {
  project: Project;
  compact?: boolean;
}) {
  const frame = compact ? 'aspect-2/1 md:aspect-16/10' : 'aspect-16/10';
  return (
    <li
      className={cn(
        'group relative grid gap-x-8 border-t border-rule md:grid-cols-12',
        compact ? 'gap-y-4 py-6 md:py-8' : 'gap-y-5 py-8 md:py-12',
      )}
    >
      <div
        className={cn(
          'md:order-last',
          compact ? 'md:col-span-4' : 'md:col-span-5',
        )}
      >
        {project.image ? (
          <ProjectImage
            id={project.id}
            image={project.image}
            sizes={
              compact
                ? '(min-width: 1248px) 363px, (min-width: 768px) 30vw, 92vw'
                : '(min-width: 1248px) 460px, (min-width: 768px) 40vw, 92vw'
            }
            className={cn('w-full object-cover object-top', frame)}
          />
        ) : (
          // No screenshot would say much about a kernel: its object stands in,
          // on its own piece of the desk.
          <div
            className={cn(
              'flex flex-col items-center justify-end overflow-hidden border border-rule bg-wall',
              frame,
            )}
          >
            <PixelScene
              scene={hardDisk}
              width={DISK_W}
              height={DISK_H}
              // Whole-number scales: 6× and 8×, and 4× where it's narrowest.
              className={
                compact
                  ? 'h-24 w-57 min-[24rem]:h-32 min-[24rem]:w-76 md:h-16 md:w-38 lg:h-24 lg:w-57 xl:h-32 xl:w-76'
                  : 'h-24 w-57 min-[22.5rem]:h-32 min-[22.5rem]:w-76 md:h-24 md:w-57 lg:h-32 lg:w-76'
              }
            />
            <div className="desk-edge w-full shrink-0" />
          </div>
        )}
      </div>
      <div className={compact ? 'md:col-span-8' : 'md:col-span-7'}>
        <h3 className="heading-item">
          <Link
            to={projectPath(project.id)}
            viewTransition
            onMouseEnter={() => raise(project.id)}
            onMouseLeave={() => raise(null)}
            onFocus={() => raise(project.id)}
            onBlur={() => raise(null)}
            className="decoration-[3px] underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </h3>
        <p className="meta mt-1">
          {project.kind}, {project.period}
        </p>
        <p className={cn('max-w-[60ch]', compact ? 'mt-3' : 'mt-4')}>
          {project.summary}
        </p>
        <p className={cn('meta', compact ? 'mt-3' : 'mt-4')}>
          {project.stack.join(', ')}
        </p>
      </div>
    </li>
  );
}
