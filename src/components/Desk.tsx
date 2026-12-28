import { useNavigate } from 'react-router';
import { PetCat } from '@/components/PetCat';
import { PixelScene } from '@/components/PixelScene';
import { projectPath } from '@/data/projects';
import type { Box } from '@/scene/engine';
import {
  BENCH_CAT_BOX,
  BENCH_H,
  BENCH_LABEL,
  BENCH_OBJECTS,
  BENCH_W,
  type Placed,
  raise,
  SMALL_BENCH_CAT_BOX,
  SMALL_BENCH_H,
  SMALL_BENCH_LABEL,
  SMALL_BENCH_OBJECTS,
  SMALL_BENCH_W,
  smallWorkbench,
  workbench,
} from '@/scene/workbench';
import { cn } from '@/utils/cn';

/** Which object is under a point of the desk, in scene pixels. */
const objectAt = (objects: Placed[], x: number, y: number) =>
  objects.find(
    ({ box }) =>
      x >= box.x && x < box.x + box.w && y >= box.y && y < box.y + box.h,
  );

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
  cat: Box;
  className: string;
}) {
  const navigate = useNavigate();
  const pick = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return objectAt(
      objects,
      ((e.clientX - r.left) / r.width) * width,
      ((e.clientY - r.top) / r.height) * height,
    );
  };
  return (
    // A pointer shortcut: the project list below has the real links.
    // biome-ignore lint/a11y/noStaticElementInteractions: see above
    // biome-ignore lint/a11y/useKeyWithClickEvents: see above
    <div
      className={cn('relative', className)}
      onMouseMove={(e) => {
        const hit = pick(e);
        e.currentTarget.style.cursor = hit ? 'pointer' : '';
        raise(hit?.id ?? null);
      }}
      onMouseLeave={() => raise(null)}
      onClick={(e) => {
        const hit = pick(e);
        const onCat = (e.target as Element).closest('button');
        if (hit && !onCat)
          navigate(projectPath(hit.id), { viewTransition: true });
      }}
    >
      <PixelScene
        scene={scene}
        width={width}
        height={height}
        label={label}
        className="h-full w-full"
      />
      <PetCat box={cat} sceneW={width} sceneH={height} />
    </div>
  );
}

/**
 * Home's desk: an object per project, at whole-number scales (4×, 5× and 6×;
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
        cat={SMALL_BENCH_CAT_BOX}
        className="h-36 w-66 min-[24.375rem]:h-48 min-[24.375rem]:w-88 md:hidden"
      />
      <Bench
        scene={workbench}
        objects={BENCH_OBJECTS}
        width={BENCH_W}
        height={BENCH_H}
        label={BENCH_LABEL}
        cat={BENCH_CAT_BOX}
        className="hidden md:block md:h-30 md:w-144 min-[52.5rem]:h-40 min-[52.5rem]:w-192 min-[67rem]:h-50 min-[67rem]:w-240 min-[78rem]:h-60 min-[78rem]:w-288"
      />
    </>
  );
}
