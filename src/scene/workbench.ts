/**
 * Home's desk: the best projects' objects side by side on clear ground, so
 * the wall shows behind them, and the cat beside its mug.
 */
import { CRANE_H, CRANE_W, paperCrane } from './crane';
import type { Box, Scene, SceneFactory } from './engine';
import { DISK_H, DISK_W, hardDisk } from './hardDisk';
import { BARE_MONITOR_W, bareMonitor, MONITOR_H } from './monitor';
import { MUG_CAT_BOX, MUG_CAT_W, mugCat } from './mug';
import { TOASTER_H, TOASTER_W, toaster } from './toaster';

export interface Placed {
  /** Id of the project or job the object stands for. */
  id: string;
  scene: SceneFactory;
  box: Box;
}

export const standing = (
  id: string,
  scene: SceneFactory,
  x: number,
  sceneH: number,
  w: number,
  h: number,
): Placed => ({ id, scene, box: { x, y: sceneH - h, w, h } });

export const BENCH_W = 192;
export const BENCH_H = 40;
export const BENCH_OBJECTS: Placed[] = [
  standing('iqbank', bareMonitor, 0, BENCH_H, BARE_MONITOR_W, MONITOR_H),
  standing('kidneyos', hardDisk, 70, BENCH_H, DISK_W, DISK_H),
  standing('ctws', toaster, 117, BENCH_H, TOASTER_W, TOASTER_H),
  standing('evogami', paperCrane, 144, BENCH_H, CRANE_W, CRANE_H),
];

export const BENCH_LABEL =
  'Pixel art: a desk with a monitor, an open hard disk, a toaster, a paper crane hanging from a lamp, and a cat eyeing a mug';

/** The cat and its mug, laid over a desk; they reach below it (see Desk). */
export interface CatOnDesk {
  scene: SceneFactory;
  /** On the desk, in its pixels. */
  box: Box;
}

/** Room under a desk for the mug to fall through: its edge, at any scale. */
const FALL = 12;

const catAt = (x: number, surface: number, benchH: number): CatOnDesk => {
  const y = surface - MUG_CAT_BOX.y - MUG_CAT_BOX.h;
  const h = benchH - y + FALL;
  return { scene: mugCat(h), box: { x, y, w: MUG_CAT_W, h } };
};

export const BENCH_CAT = catAt(47, BENCH_H, BENCH_H);

/** The object picked out on the desk: it stands a pixel proud. */
let raised: string | null = null;
export function raise(id: string | null) {
  raised = id;
}

/** The phone's narrower desk, with the cat up on the monitor. */
export const SMALL_BENCH_W = 88;
export const SMALL_BENCH_H = 48;
export const SMALL_BENCH_OBJECTS: Placed[] = [
  standing('iqbank', bareMonitor, 0, SMALL_BENCH_H, BARE_MONITOR_W, MONITOR_H),
  standing('kidneyos', hardDisk, 50, SMALL_BENCH_H, DISK_W, DISK_H),
];
export const SMALL_BENCH_LABEL =
  'Pixel art: a desk with a cat and a mug on top of a monitor, and an open hard disk';

export const SMALL_BENCH_CAT = catAt(
  25,
  SMALL_BENCH_H - MONITOR_H + 4,
  SMALL_BENCH_H,
);

/** Several objects as one scene. */
export function compose(objects: Placed[]): SceneFactory {
  return (ctx, mood) => {
    const parts: { id: string; box: Box; scene: Scene }[] = objects.map(
      ({ id, scene, box }) => ({ id, box, scene: scene(ctx, mood) }),
    );
    return {
      update(dt) {
        for (const { scene } of parts) scene.update(dt);
      },
      render() {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        for (const { id, scene, box } of parts) {
          ctx.save();
          ctx.beginPath();
          // A pixel of headroom, for when it's raised.
          ctx.rect(box.x, box.y - 1, box.w, box.h + 1);
          ctx.clip();
          ctx.translate(box.x, box.y - (id === raised ? 1 : 0));
          scene.render();
          ctx.restore();
        }
      },
    };
  };
}

export const workbench = compose(BENCH_OBJECTS);

export const smallWorkbench = compose(SMALL_BENCH_OBJECTS);
