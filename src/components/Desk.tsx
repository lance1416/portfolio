import { Link } from 'react-router';
import { boxStyle, PetCat } from '@/components/PetCat';
import { PixelScene } from '@/components/PixelScene';
import { projectPath, projects } from '@/data/projects';
import { MUG_CAT_BOX, nudge } from '@/scene/mug';
import {
  BENCH_CAT,
  BENCH_H,
  BENCH_LABEL,
  BENCH_OBJECTS,
  BENCH_W,
  type CatOnDesk,
  type Placed,
  raise,
  SMALL_BENCH_CAT,
  SMALL_BENCH_H,
  SMALL_BENCH_LABEL,
  SMALL_BENCH_OBJECTS,
  SMALL_BENCH_W,
  smallWorkbench,
  workbench,
} from '@/scene/workbench';
import { cn } from '@/utils/cn';

const titleOf = (id: string) =>
  projects.find((project) => project.id === id)?.title;

/**
 * A desk scene, with a link over each object that shows its project's name,
 * and the cat with its mug.
 */
function Bench({
  objects,
  scene,
  width,
  height,
  label,
  cat,
  className,
}: {
  objects: Placed[];
  scene: typeof workbench;
  width: number;
  height: number;
  label: string;
  cat: CatOnDesk;
  className: string;
}) {
  return (
    <div className={cn('relative', className)}>
      <PixelScene
        scene={scene}
        width={width}
        height={height}
        label={label}
        className="h-full w-full"
      />
      {objects.map(({ id, box }) => (
        <Link
          key={id}
          to={projectPath(id)}
          viewTransition
          onMouseEnter={() => raise(id)}
          onMouseLeave={() => raise(null)}
          onFocus={() => raise(id)}
          onBlur={() => raise(null)}
          style={boxStyle(box, width, height)}
          className="group absolute"
        >
          <span className="absolute bottom-full left-0 pb-2 text-meta font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            {titleOf(id)}
          </span>
        </Link>
      ))}
      {/* Cut off at the bottom of the desk's edge, where the mug disappears. */}
      <div
        style={{
          ...boxStyle(cat.box, width, height),
          height: `calc(${100 - (cat.box.y / height) * 100}% + 2.25rem)`,
        }}
        className="pointer-events-none absolute overflow-hidden"
      >
        <PixelScene
          scene={cat.scene}
          width={cat.box.w}
          height={cat.box.h}
          className="h-auto w-full"
        />
      </div>
      <PetCat
        spot="home"
        box={{
          ...MUG_CAT_BOX,
          x: cat.box.x + MUG_CAT_BOX.x,
          y: cat.box.y + MUG_CAT_BOX.y,
        }}
        sceneW={width}
        sceneH={height}
        onPet={nudge}
      />
    </div>
  );
}

/**
 * Home's desk: the best projects' objects, at whole-number scales (4×, 5× and 6×;
 * the phone has its own, narrower desk).
 */
export function Desk() {
  return (
    <>
      <Bench
        scene={smallWorkbench}
        objects={SMALL_BENCH_OBJECTS}
        width={SMALL_BENCH_W}
        height={SMALL_BENCH_H}
        label={SMALL_BENCH_LABEL}
        cat={SMALL_BENCH_CAT}
        className="h-36 w-66 min-[24.375rem]:h-48 min-[24.375rem]:w-88 md:hidden"
      />
      <Bench
        scene={workbench}
        objects={BENCH_OBJECTS}
        width={BENCH_W}
        height={BENCH_H}
        label={BENCH_LABEL}
        cat={BENCH_CAT}
        className="hidden md:block md:h-30 md:w-144 min-[52.5rem]:h-40 min-[52.5rem]:w-192 min-[67rem]:h-50 min-[67rem]:w-240 min-[78rem]:h-60 min-[78rem]:w-288"
      />
    </>
  );
}
