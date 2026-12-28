import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { PetCat } from '@/components/PetCat';
import { PixelScene } from '@/components/PixelScene';
import { type Project, projectPath, type SmallProject } from '@/data/projects';
import { NAP_BOX, NAP_H, NAP_W, nap, wake } from '@/scene/nap';
import { OBJECTS } from '@/scene/objects';
import { cn } from '@/utils/cn';

/** Pixels per scene pixel: whole numbers, larger for the short objects. */
const TALL = '[--k:2px] md:[--k:3px] lg:[--k:4px] xl:[--k:5px]';
const SHORT = '[--k:3px] md:[--k:5px] lg:[--k:7px] xl:[--k:8px]';

/** An object at the scale of its shelf. */
function OnShelf({
  scene,
  w,
  h,
  children,
}: {
  scene: Parameters<typeof PixelScene>[0]['scene'];
  w: number;
  h: number;
  children?: ReactNode;
}) {
  return (
    <div
      style={{ '--w': w, '--h': h } as React.CSSProperties}
      className={cn(
        'relative h-[calc(var(--h)*var(--k))] w-[calc(var(--w)*var(--k))]',
        h > 20 ? TALL : SHORT,
      )}
    >
      {/* The wood behind it is dark in both themes. */}
      <PixelScene
        scene={scene}
        width={w}
        height={h}
        mood="night"
        className="h-full w-full"
      />
      {children}
    </div>
  );
}

/** One compartment: what stands in it, over a shelf with a label. */
function Compartment({
  children,
  label,
  className,
}: {
  children?: ReactNode;
  label?: ReactNode;
  className?: string;
}) {
  return (
    <li className={cn('group relative flex flex-col', className)}>
      <div className="flex h-28 items-end justify-center bg-niche transition-colors duration-100 group-has-[a:hover,a:focus-visible]:bg-niche-lit md:h-36 lg:h-48 xl:h-60">
        {children}
      </div>
      <div className="flex-1 border-t-8 border-wood-top bg-wood-front p-2 md:border-t-12 md:p-3">
        {label && <div className="bg-page px-3 pt-2 pb-1.5">{label}</div>}
      </div>
    </li>
  );
}

/** Compartments it takes to fill the last shelf, `columns` across. */
const spare = (used: number, columns: number) =>
  (columns - (used % columns)) % columns;

/**
 * Every project: the ones with a page stand on the shelves, the smaller ones
 * are in the drawers. The cat has the first empty compartment, so there's
 * always one, and a full shelf means a new shelf.
 */
export function Cabinet({
  projects,
  smallProjects,
}: {
  projects: Project[];
  smallProjects: SmallProject[];
}) {
  const used = projects.length + 1;
  // Two across on phones, three from md.
  const spares = [spare(used, 2), spare(used, 3)] as const;
  return (
    <div className="border-8 border-b-0 border-wood-top bg-wood-top md:border-12 md:border-b-0">
      <h2 className="sr-only">Main projects</h2>
      <ul className="grid grid-cols-2 gap-x-2 md:grid-cols-3 md:gap-x-3">
        {projects.map((project) => {
          const object = OBJECTS[project.id];
          return (
            <Compartment
              key={project.id}
              label={
                <>
                  <h3 className="font-bold">
                    <Link
                      to={projectPath(project.id)}
                      viewTransition
                      className="decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="meta">
                    {project.kind}, {project.period}
                  </p>
                </>
              }
            >
              {object && (
                <OnShelf scene={object.scene} w={object.w} h={object.h} />
              )}
            </Compartment>
          );
        })}
        <Compartment
          label={
            <>
              <p className="font-bold">Taken</p>
              <p className="meta">Yuyuan, until the next project</p>
            </>
          }
        >
          <OnShelf scene={nap} w={NAP_W} h={NAP_H}>
            <PetCat
              spot="projects"
              box={NAP_BOX}
              sceneW={NAP_W}
              sceneH={NAP_H}
              onPet={wake}
              className="outline-white"
            />
          </OnShelf>
        </Compartment>
        {Array.from({ length: Math.max(...spares) }, (_, i) => (
          <Compartment
            // biome-ignore lint/suspicious/noArrayIndexKey: they're all the same
            key={i}
            className={cn(
              i >= spares[0] && 'max-md:hidden',
              i >= spares[1] && 'md:hidden',
            )}
          />
        ))}
      </ul>

      <h2 className="sr-only">Smaller projects</h2>
      <ul className="grid gap-2 py-2 md:grid-cols-3 md:gap-3 md:py-3">
        {smallProjects.map(({ title, year, stack, description, link }) => (
          <li key={title} className="bg-wood-front p-2 md:p-3">
            <details>
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <div className="bg-page px-3 pt-2 pb-1.5">
                  <h3 className="font-bold">{title}</h3>
                  <p className="meta">
                    {year}, {stack.join(', ')}
                  </p>
                </div>
                {/* The knob. */}
                <div className="mx-auto mt-3 h-3 w-5 border-b-6 border-[#9a7a32] bg-lamp" />
              </summary>
              <div className="mt-3 bg-page p-3">
                <p>{description}</p>
                {link && (
                  <a
                    href={link.url}
                    className="link mt-1 inline-flex min-h-11 items-center"
                  >
                    {link.label}
                  </a>
                )}
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
