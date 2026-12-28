import {
  type ComponentProps,
  type ReactNode,
  useLayoutEffect,
  useRef,
} from 'react';
import { Link, useLocation, useNavigationType } from 'react-router';
import { PetCat } from '@/components/PetCat';
import { PixelScene } from '@/components/PixelScene';
import { ShelfLight } from '@/components/ShelfLight';
import { type Project, projectPath, type SmallProject } from '@/data/projects';
import { useDoor } from '@/hooks/useDoor';
import { NAP_BOX, NAP_H, NAP_W, nap, wake } from '@/scene/nap';
import { OBJECTS, type SceneObject } from '@/scene/objects';
import { cn } from '@/utils/cn';

/** Pixels per scene pixel: whole numbers, as large as fits a compartment. */
const scaleFor = (w: number, h: number) => {
  if (h > 20) return '[--k:2px] md:[--k:3px] lg:[--k:4px] xl:[--k:5px]';
  if (w > 30) return '[--k:3px] md:[--k:5px] lg:[--k:7px] xl:[--k:8px]';
  return '[--k:4px] md:[--k:6px] lg:[--k:8px] xl:[--k:9px]';
};

/** An object at the scale of its shelf. */
function OnShelf({
  scene,
  w,
  h,
  style,
  children,
}: Pick<SceneObject, 'scene' | 'w' | 'h'> & {
  style?: React.CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      style={{ ...style, '--w': w, '--h': h } as React.CSSProperties}
      className={cn(
        'relative h-[calc(var(--h)*var(--k))] w-[calc(var(--w)*var(--k))]',
        scaleFor(w, h),
      )}
    >
      <PixelScene
        scene={scene}
        width={w}
        height={h}
        className="h-full w-full"
      />
      {children}
    </div>
  );
}

/** A card in a brass holder. */
function Label({ children }: { children: ReactNode }) {
  return (
    <div className="flex-1 border-2 border-brass bg-label px-2.5 pt-2 pb-1.5 md:px-3">
      {children}
    </div>
  );
}

/** One compartment: what stands in it, over a shelf with a label. */
function Compartment({
  children,
  label,
  wall,
  className,
}: {
  children?: ReactNode;
  label?: ReactNode;
  wall?: ComponentProps<'div'>;
  className?: string;
}) {
  return (
    <li className={cn('group relative flex flex-col', className)}>
      <div
        {...wall}
        className={cn(
          'relative flex h-28 items-end justify-center md:h-36 lg:h-48 xl:h-60',
          wall?.className ?? 'bg-lining-bare',
        )}
      >
        {children}
      </div>
      <div className="flex flex-1 flex-col border-t-6 border-cabinet-edge bg-cabinet py-2 md:border-t-8 md:py-3">
        {label && <Label>{label}</Label>}
      </div>
    </li>
  );
}

/** A project's: lined, with a light that comes on, and the way into its page. */
function ProjectCompartment({ project }: { project: Project }) {
  const { id, title, kind, period } = project;
  const object = OBJECTS[id];
  const door = useDoor(projectPath(id));

  // Back from the project's page: to its shelf, if that's further down.
  const { state } = useLocation();
  const isReturn = useNavigationType() === 'PUSH' && state?.from === id;
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!isReturn) return;
    window.scrollTo(0, 0);
    ref.current?.parentElement?.scrollIntoView({ block: 'nearest' });
  }, [isReturn]);

  return (
    <Compartment
      wall={{ ref, style: door.lining, className: object?.lining }}
      label={
        <>
          <h3 className="text-lead leading-snug font-bold">
            <Link
              to={projectPath(id)}
              viewTransition
              className="decoration-2 underline-offset-4 outline-offset-1 group-hover:underline after:absolute after:inset-0"
            >
              {title}
            </Link>
          </h3>
          <p className="meta">{kind}</p>
          <p className="meta">{period}</p>
        </>
      }
    >
      <div className="absolute inset-0 bg-white opacity-0 transition-opacity duration-100 group-has-[a:hover,a:focus-visible]:opacity-50 dark:group-has-[a:hover,a:focus-visible]:opacity-20" />
      <ShelfLight />
      {object && (
        <OnShelf
          scene={object.scene}
          w={object.w}
          h={object.h}
          style={door.object}
        />
      )}
    </Compartment>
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
  // Two across on phones (one, with text at twice the size), three from md.
  const spares = [spare(used, 2), spare(used, 3)] as const;
  return (
    <div>
      <div className="-mx-2 h-4 border-t-6 border-cabinet-edge bg-cabinet-shade md:-mx-3 md:h-5 md:border-t-8" />
      <div className="bg-cabinet px-2 md:px-3">
        <h2 className="sr-only">Main projects</h2>
        <ul className="grid grid-cols-1 gap-x-2 min-[18rem]:grid-cols-2 md:grid-cols-3 md:gap-x-3">
          {projects.map((project) => (
            <ProjectCompartment key={project.id} project={project} />
          ))}
          <Compartment
            label={
              <>
                <p className="text-lead leading-snug font-bold">Taken</p>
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
                'max-[18rem]:hidden',
                i >= spares[0] && 'max-md:hidden',
                i >= spares[1] && 'md:hidden',
              )}
            />
          ))}
        </ul>

        <h2 className="sr-only">Smaller projects</h2>
        <ul className="grid grid-cols-1 items-start gap-2 pb-2 md:gap-3 md:pb-3 lg:grid-cols-3">
          {smallProjects.map(({ title, year, stack, description, link }) => (
            <li key={title}>
              <details>
                <summary className="group flex cursor-pointer list-none flex-col border-t-4 border-b-4 border-t-cabinet-edge border-b-cabinet-shade bg-drawer p-2 -outline-offset-3 outline-label transition-colors duration-100 hover:bg-drawer-lit md:p-3 dark:outline-ink [&::-webkit-details-marker]:hidden">
                  <Label>
                    <h3 className="font-bold">{title}</h3>
                    <p className="meta">
                      {year}, {stack.join(', ')}
                    </p>
                  </Label>
                  {/* The pull. */}
                  <div className="mx-auto mt-3 h-3 w-12 border-b-6 border-brass bg-lamp transition-colors duration-100 group-hover:bg-lamp-bright" />
                </summary>
                {/* What's in it, on paper. */}
                <div className="bg-cabinet-shade px-3 pt-3 pb-3 md:px-4">
                  <div className="bg-label p-3">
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
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
      {/* Its feet, with the wall showing between them. */}
      <div className="flex h-4 justify-between md:h-5">
        <div className="w-10 bg-cabinet md:w-16" />
        <div className="w-10 bg-cabinet md:w-16" />
      </div>
    </div>
  );
}
