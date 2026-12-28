/**
 * Home's desk: one object per project, side by side on transparent ground so
 * the wall shows behind them. Each object is also a scene of its own, at the
 * top of its project's page.
 */
import { CAT_H, CAT_W, drawCat } from './cat';
import { CRANE_CAT_BOX, CRANE_H, CRANE_W, paperCrane } from './crane';
import type { Box, Scene, SceneFactory } from './engine';
import { DISK_H, DISK_W, hardDisk } from './hardDisk';
import { MONITOR_H, MONITOR_W, monitor } from './monitor';
import { pointerIn } from './pointer';
import { TOASTER_H, TOASTER_W, toaster } from './toaster';

export interface Placed {
  /** Id of the project the object stands for. */
  id: string;
  scene: SceneFactory;
  box: Box;
}

const at = (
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
  at('iqbank', monitor, 0, BENCH_H, MONITOR_W, MONITOR_H),
  at('kidneyos', hardDisk, 70, BENCH_H, DISK_W, DISK_H),
  at('ctws', toaster, 117, BENCH_H, TOASTER_W, TOASTER_H),
  at('evogami', paperCrane, 144, BENCH_H, CRANE_W, CRANE_H),
];

export const BENCH_LABEL =
  'Pixel art: a desk with a monitor, an open hard disk, a toaster, and a cat watching a paper crane';

export const BENCH_CAT_BOX: Box = {
  ...CRANE_CAT_BOX,
  x: 144 + CRANE_CAT_BOX.x,
};

/** The object picked out on the desk: it stands a pixel proud. */
let raised: string | null = null;
export function raise(id: string | null) {
  raised = id;
}

/** The phone's narrower desk, with the cat up on the monitor. */
export const SMALL_BENCH_W = 88;
export const SMALL_BENCH_H = 48;
export const SMALL_BENCH_OBJECTS: Placed[] = [
  at('iqbank', monitor, 0, SMALL_BENCH_H, 48, MONITOR_H),
  at('kidneyos', hardDisk, 50, SMALL_BENCH_H, DISK_W, DISK_H),
];
export const SMALL_BENCH_LABEL =
  'Pixel art: a desk with a cat sitting on a monitor, and an open hard disk';

export const SMALL_BENCH_CAT_BOX: Box = {
  x: 25,
  y: SMALL_BENCH_H - MONITOR_H + 4 - CAT_H,
  w: CAT_W,
  h: CAT_H,
};

function compose(objects: Placed[], extra?: SceneFactory): SceneFactory {
  return (ctx, mood) => {
    const parts: { id: string; box: Box; scene: Scene }[] = objects.map(
      ({ id, scene, box }) => ({ id, box, scene: scene(ctx, mood) }),
    );
    const last = extra?.(ctx, mood);
    return {
      update(dt) {
        for (const { scene } of parts) scene.update(dt);
        last?.update(dt);
      },
      render() {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        for (const { id, scene, box } of parts) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(box.x, box.y, box.w, box.h);
          ctx.clip();
          ctx.translate(box.x, box.y - (id === raised ? 1 : 0));
          scene.render();
          ctx.restore();
        }
        last?.render();
      },
    };
  };
}

export const workbench = compose(BENCH_OBJECTS);

const catOnMonitor: SceneFactory = (ctx) => {
  let t = 0;
  return {
    update(dt) {
      t += dt;
    },
    render() {
      const { x, y } = SMALL_BENCH_CAT_BOX;
      drawCat(ctx, x, y, t, pointerIn(ctx.canvas));
    },
  };
};

export const smallWorkbench = compose(SMALL_BENCH_OBJECTS, catOnMonitor);
