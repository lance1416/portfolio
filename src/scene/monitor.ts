/**
 * IQBank's object on the desk: a monitor with a multiple-choice question in
 * the platform's blue. The highlighted answer moves now and then, as if
 * someone were working through it. A mug steams beside it.
 */
import { type Mood, px, rect, type SceneFactory } from './engine';

export const MONITOR_W = 60;
export const MONITOR_H = 40;

const IQBANK = '#3b5fb2';
const LINE = '#8a93a8';
const SCREEN = '#e8ecf6';
/** Lighter in the dark theme, where near-black sinks into the wall. */
const BEZEL: Record<Mood, string> = { dusk: '#202028', night: '#3a3f58' };
const STAND: Record<Mood, string> = { dusk: '#3a3a44', night: '#50567a' };

const ANSWERS = [22, 16, 25, 19];

export const monitor: SceneFactory = (ctx, mood) => {
  let t = 0;
  return {
    update(dt) {
      t += dt;
    },
    render() {
      ctx.clearRect(0, 0, MONITOR_W, MONITOR_H);

      rect(ctx, 0, 4, 46, 30, BEZEL[mood]);
      rect(ctx, 20, 34, 6, 4, STAND[mood]);
      rect(ctx, 14, 38, 18, 2, STAND[mood]);

      rect(ctx, 2, 6, 42, 26, SCREEN);
      rect(ctx, 2, 6, 42, 3, IQBANK);
      rect(ctx, 4, 7, 6, 1, '#c9d5f2');
      rect(ctx, 38, 7, 4, 1, '#c9d5f2');

      // The question, a cursor blinking after it.
      rect(ctx, 5, 11, 30, 1, '#4a5268');
      rect(ctx, 5, 13, 18, 1, '#4a5268');
      if (Math.floor(t * 2) % 2) rect(ctx, 24, 13, 1, 1, '#4a5268');

      const chosen = Math.floor(t / 3) % ANSWERS.length;
      ANSWERS.forEach((w, i) => {
        const y = 17 + i * 4;
        if (i === chosen) rect(ctx, 4, y - 1, 38, 3, '#cbd8f5');
        rect(ctx, 6, y, 2, 1, i === chosen ? IQBANK : LINE);
        rect(ctx, 11, y, w, 1, i === chosen ? IQBANK : '#b4bccd');
      });

      // The mug: a handle, a band, two wisps of steam.
      rect(ctx, 51, 34, 6, 6, '#fbf4e6');
      rect(ctx, 56, 34, 1, 6, '#d9cfbd');
      rect(ctx, 57, 35, 2, 1, '#d9cfbd');
      rect(ctx, 58, 36, 1, 2, '#d9cfbd');
      rect(ctx, 57, 38, 1, 1, '#d9cfbd');
      rect(ctx, 51, 36, 6, 1, '#d0605a');
      for (const offset of [0, 0.9]) {
        const k = ((t * 0.5 + offset) % 1.8) / 1.8;
        ctx.globalAlpha = 0.8 * (1 - k);
        px(
          ctx,
          53 + offset * 2 + Math.sin(t * 2 + offset * 3) * 0.8,
          32 - k * 7,
          mood === 'night' ? '#b4bcd0' : '#ffffff',
        );
      }
      ctx.globalAlpha = 1;
    },
  };
};
