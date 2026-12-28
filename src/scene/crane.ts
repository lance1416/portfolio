/**
 * Evogami's object on the desk: a paper crane in the game's white and gold,
 * swinging on a thread from the desk lamp like a cat toy. On Evogami's own
 * page the cat watches it go back and forth.
 */
import { CAT_H, CAT_W, drawCat } from './cat';
import { type Box, type Mood, px, rect, type SceneFactory } from './engine';

export const CRANE_W = 48;
export const CRANE_H = 40;
/** Without the room for the cat. */
export const CRANE_ALONE_W = 33;

export const CRANE_CAT_BOX: Box = {
  x: CRANE_W - CAT_W,
  y: CRANE_H - CAT_H,
  w: CAT_W,
  h: CAT_H,
};

const METAL: Record<Mood, string> = { dusk: '#3a3a44', night: '#6c7399' };

// Side on, facing left: the wing raised and swept back, a long gold neck
// rising to a head bent down at the tip, a long gold tail, and a body that
// tapers to a point underneath. `w` white paper, `v` its shaded fold, `g` gold.
const CRANE = [
  '..........w....',
  '.........ww....',
  'gg......www...g',
  'g.g....wwwv..g.',
  '...g..wwwvv.g..',
  '....g.wwwvvg...',
  '.....gwwwvg....',
  '......wwvv.....',
  '.......wv......',
];
const HOLD = 10; // the column the thread is tied to (the wing tip)

const COLORS = { w: '#f7f3ea', v: '#ddd3bd', g: '#d9aa3c' };
/** Traced round the crane, so white paper shows on a white card too. */
const OUTLINE = '#9a7a32';
const PIVOT = { x: 24, y: 9 };
const THREAD = 12;

const draw =
  (cat: boolean): SceneFactory =>
  (ctx, mood) => {
    let t = 0;
    return {
      update(dt) {
        t += dt;
      },
      render() {
        ctx.clearRect(0, 0, CRANE_W, CRANE_H);

        // The lamp: a base, a post, an arm and a shade over its bulb.
        rect(ctx, 0, 38, 11, 2, METAL[mood]);
        rect(ctx, 5, 6, 1, 32, METAL[mood]);
        rect(ctx, 5, 5, 17, 1, METAL[mood]);
        rect(ctx, 21, 3, 7, 2, '#f2c15b');
        rect(ctx, 19, 5, 11, 2, '#f2c15b');
        rect(ctx, 21, 7, 7, 1, '#fff1c4');

        // A pendulum: the thread swings, the crane hangs from its end.
        const angle = Math.sin(t * 1.5) * 0.22;
        const end = {
          x: PIVOT.x + Math.sin(angle) * THREAD,
          y: PIVOT.y + Math.cos(angle) * THREAD,
        };
        ctx.globalAlpha = 0.6;
        for (let i = 0; i <= THREAD; i++) {
          const k = i / THREAD;
          px(
            ctx,
            PIVOT.x + (end.x - PIVOT.x) * k,
            PIVOT.y + (end.y - PIVOT.y) * k,
            mood === 'night' ? '#b4bcd0' : '#4a5268',
          );
        }
        ctx.globalAlpha = 1;
        const left = Math.round(end.x) - HOLD;
        const top = Math.round(end.y) + 1;
        const filled = (dx: number, dy: number) =>
          (CRANE[dy]?.[dx] ?? '.') !== '.';
        // Outline first: every empty pixel touching the crane.
        for (let dy = -1; dy <= CRANE.length; dy++) {
          for (let dx = -1; dx <= CRANE[0].length; dx++) {
            if (filled(dx, dy)) continue;
            if (
              filled(dx - 1, dy) ||
              filled(dx + 1, dy) ||
              filled(dx, dy - 1) ||
              filled(dx, dy + 1)
            ) {
              px(ctx, left + dx, top + dy, OUTLINE);
            }
          }
        }
        CRANE.forEach((row, dy) => {
          [...row].forEach((ch, dx) => {
            if (ch !== '.')
              px(ctx, left + dx, top + dy, COLORS[ch as 'w' | 'v' | 'g']);
          });
        });

        if (!cat) return;
        // It only has eyes for the crane.
        drawCat(ctx, CRANE_CAT_BOX.x, CRANE_CAT_BOX.y, t, {
          x: end.x,
          y: end.y + 3,
        });
      },
    };
  };

export const paperCrane = draw(false);
export const craneAndCat = draw(true);
