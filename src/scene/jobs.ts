/**
 * Experience's desk, an object per job: IQBank's monitor; a whiteboard where
 * a small neural network is run until it gets one wrong, as at Fabrial Labs;
 * and an assignment being marked, with a red pen in the cup beside it.
 */
import { type Ctx, type Mood, px, rect, type SceneFactory } from './engine';
import { BARE_MONITOR_W, bareMonitor, MONITOR_H } from './monitor';
import { compose, type Placed, standing } from './workbench';

const METAL: Record<Mood, string> = { dusk: '#3a3a44', night: '#6a7198' };
const PAPER = '#f6f7fa';
const LINE = '#b4bccd';
const RED = '#c8322f';
const GREEN = '#2f8f5b';

const BOARD_W = 36;
const BOARD_H = 32;
/** The network's layers: the x of each, and the y of its nodes. */
const LAYERS = [
  { x: 5, ys: [4, 11, 18] },
  { x: 16, ys: [2, 8, 14, 20] },
  { x: 27, ys: [7, 15] },
];
/** One run through the network, in seconds; every third finds a mistake. */
const RUN = 3.5;

/** A one-pixel line between two nodes. */
function wire(ctx: Ctx, x0: number, y0: number, x1: number, y1: number) {
  for (let x = x0; x <= x1; x++)
    px(ctx, x, Math.round(y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)), '#d5dae5');
}

const whiteboard: SceneFactory = (ctx, mood) => {
  let t = 0;
  return {
    update(dt) {
      t += dt;
    },
    render() {
      ctx.clearRect(0, 0, BOARD_W, BOARD_H);
      rect(ctx, 5, 24, 2, 8, METAL[mood]);
      rect(ctx, 29, 24, 2, 8, METAL[mood]);
      rect(ctx, 0, 0, BOARD_W, 25, METAL[mood]);
      rect(ctx, 1, 1, BOARD_W - 2, 23, PAPER);

      LAYERS.slice(1).forEach((to, i) => {
        const from = LAYERS[i];
        for (const a of from.ys)
          for (const b of to.ys) wire(ctx, from.x + 3, a + 1, to.x, b + 1);
      });
      // A run lights the layers one by one, then the answer is checked.
      const reached = Math.floor((t % RUN) / 0.7);
      const wrong = Math.floor(t / RUN) % 3 === 2;
      LAYERS.forEach(({ x, ys }, layer) => {
        ys.forEach((y, i) => {
          let color = reached >= layer ? '#5f7bc4' : LINE;
          if (layer === 2 && reached > 2)
            color = wrong && i === 1 ? RED : GREEN;
          rect(ctx, x, y, 3, 3, color);
        });
      });
      // The counterexample gets a ring.
      if (wrong && reached > 2) {
        rect(ctx, 25, 13, 7, 1, RED);
        rect(ctx, 25, 19, 7, 1, RED);
        rect(ctx, 25, 13, 1, 7, RED);
        rect(ctx, 31, 13, 1, 7, RED);
      }
    },
  };
};

const MARKING_W = 31;
const MARKING_H = 30;
const ANSWERS = [8, 7, 8, 6];

const marking: SceneFactory = (ctx, mood) => {
  let t = 0;
  return {
    update(dt) {
      t += dt;
    },
    render() {
      ctx.clearRect(0, 0, MARKING_W, MARKING_H);
      // The clipboard and its clip.
      rect(ctx, 0, 2, 20, 28, '#3f7f86');
      rect(ctx, 2, 4, 16, 24, PAPER);
      rect(ctx, 6, 1, 8, 4, METAL[mood]);
      rect(ctx, 8, 0, 4, 1, METAL[mood]);
      // A tick for each answer in turn, then a fresh sheet.
      const marked = Math.floor(t / 1.2) % 7;
      ANSWERS.forEach((w, i) => {
        const y = 8 + i * 5;
        rect(ctx, 4, y, w, 1, '#8a93a8');
        rect(ctx, 4, y + 2, w - 3, 1, LINE);
        if (i >= marked) return;
        px(ctx, 13, y + 1, RED);
        px(ctx, 14, y + 2, RED);
        px(ctx, 15, y + 1, RED);
        px(ctx, 16, y, RED);
      });
      // The red pen, and a pencil.
      rect(ctx, 25, 13, 2, 9, RED);
      rect(ctx, 25, 12, 2, 1, '#8f1f1d');
      rect(ctx, 28, 15, 1, 7, '#f2c15b');
      rect(ctx, 28, 14, 1, 1, '#f0a3a0');
      rect(ctx, 23, 20, 8, 10, '#7d8bb5');
      rect(ctx, 23, 20, 8, 1, '#a3aecf');
      rect(ctx, 30, 21, 1, 9, '#66739b');
    },
  };
};

export const JOBS_W = 137;
export const JOBS_H = 40;
/** By job id (see `src/data/experience.ts`). */
export const JOB_OBJECTS: Placed[] = [
  standing('iqbank', bareMonitor, 0, JOBS_H, BARE_MONITOR_W, MONITOR_H),
  standing('fabrial', whiteboard, 58, JOBS_H, BOARD_W, BOARD_H),
  standing('uoft-ta', marking, 106, JOBS_H, MARKING_W, MARKING_H),
];
export const JOBS_LABEL =
  'Pixel art: a desk with a monitor, a small neural network on a whiteboard, and an assignment being marked';
export const jobsDesk = compose(JOB_OBJECTS);
