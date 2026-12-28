/**
 * IQBank's mug, steaming, and the cat that can't leave it alone: on Home's
 * desk it reaches out, nudges the mug to the edge and watches it drop. A new
 * mug turns up a little later. Petting the cat (`nudge`) sets it off early.
 */
import { CAT_H, CAT_W, drawCat, drawPaw } from './cat';
import {
  type Box,
  type Ctx,
  type Mood,
  px,
  rect,
  type SceneFactory,
} from './engine';
import { pointerIn } from './pointer';

/** The mug, its top-left at (x, y): a handle, a band, two wisps of steam. */
export function drawMug(
  ctx: Ctx,
  x: number,
  y: number,
  t: number,
  mood: Mood,
  steaming = true,
) {
  rect(ctx, x, y, 6, 6, '#fbf4e6');
  rect(ctx, x + 5, y, 1, 6, '#d9cfbd');
  rect(ctx, x + 6, y + 1, 2, 1, '#d9cfbd');
  rect(ctx, x + 7, y + 2, 1, 2, '#d9cfbd');
  rect(ctx, x + 6, y + 4, 1, 1, '#d9cfbd');
  rect(ctx, x, y + 2, 6, 1, '#d0605a');
  if (!steaming) return;
  for (const offset of [0, 0.9]) {
    const k = ((t * 0.5 + offset) % 1.8) / 1.8;
    ctx.globalAlpha = 0.8 * (1 - k);
    px(
      ctx,
      x + 2 + offset * 2 + Math.sin(t * 2 + offset * 3) * 0.8,
      y - 2 - k * 7,
      mood === 'night' ? '#b4bcd0' : '#ffffff',
    );
  }
  ctx.globalAlpha = 1;
}

export const MUG_CAT_W = 24;
/** Where the cat sits in its scene; the surface it sits on is just below. */
export const MUG_CAT_BOX: Box = { x: 0, y: 8, w: CAT_W, h: CAT_H };
const MUG = { x: 12, y: 12 };

// One round, in seconds: when each part of it starts.
const REACH = 9;
const PUSH = 10;
const DROP = 12;
const NEW_MUG = 15;

let nudged = false;

/** Has the cat go for the mug now. */
export function nudge() {
  nudged = true;
}

/** The scene, `h` pixels tall: the mug falls until it's out of it. */
export const mugCat =
  (h: number): SceneFactory =>
  (ctx, mood) => {
    let t = 0;
    let round = 0;
    return {
      update(dt) {
        t += dt;
        round = (round + dt) % NEW_MUG;
        if (nudged && round < REACH) round = REACH;
        nudged = false;
      },
      render() {
        ctx.clearRect(0, 0, MUG_CAT_W, h);
        const pushed = Math.min(2, Math.max(0, Math.floor(round - PUSH) + 1));
        const fallen = Math.max(0, round - DROP);
        const y = MUG.y + Math.round(60 * fallen ** 2);
        if (y < h) drawMug(ctx, MUG.x + pushed, y, t, mood, !fallen);

        const { x: cx, y: cy } = MUG_CAT_BOX;
        drawCat(
          ctx,
          cx,
          cy,
          t,
          // It keeps its eyes on you, until there's a falling mug to watch.
          fallen > 0 && fallen < 1.5
            ? { x: MUG.x + 4, y: h }
            : pointerIn(ctx.canvas),
        );
        if (round >= REACH && fallen < 0.4) {
          const reach = Math.min(4, 1 + Math.floor((round - REACH) * 5));
          drawPaw(ctx, cx + 8, cy + 6, reach + pushed, 1);
        }
      },
    };
  };
