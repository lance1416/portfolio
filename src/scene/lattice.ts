/**
 * Research's object: the page's own surface code (see surfaceCode.ts) on a
 * stand. An X error lands on one qubit after another, in red, and the checks
 * that notice it light up.
 */
import { type Mood, rect, type SceneFactory } from './engine';
import { CHECKS, ORDER, QUBITS, trippedBy } from './surfaceCode';

export const LATTICE_W = 27;
export const LATTICE_H = 33;
export const LATTICE_LABEL =
  'Pixel art: a surface code on a stand, its checks lighting up around an error';

/** Pixels between qubits, and where the first one's centre is. */
const STEP = 8;
const FIRST = 5;

const INK: Record<Mood, string> = { dusk: '#3a3a44', night: '#8f98bd' };
const FACE = {
  X: { dusk: '#a9d8b4', night: '#7fae8d' },
  Z: { dusk: '#e9aeb0', night: '#b4696f' },
};
const LIT = '#ffcf6e';
const ERROR = '#d92f2b';

/** How long an error stays, and the pause before it, in seconds. */
const ROUND = 3.5;
const PAUSE = 0.8;

const at = (step: number) => FIRST + step * STEP;

export const lattice: SceneFactory = (ctx, mood) => {
  let t = 0;
  return {
    update(dt) {
      t += dt;
    },
    render() {
      ctx.clearRect(0, 0, LATTICE_W, LATTICE_H);
      // The stand.
      rect(ctx, 12, 24, 3, 7, INK[mood]);
      rect(ctx, 7, 31, 13, 2, INK[mood]);

      const qubit = ORDER[Math.floor(t / ROUND) % ORDER.length];
      const since = (t % ROUND) - PAUSE;
      const noticed = since > 0.4 ? trippedBy(qubit) : [];

      CHECKS.forEach(({ type, qubits, face }, i) => {
        const color = noticed.includes(i) ? LIT : FACE[type][mood];
        const x = at(Math.min(...qubits.map((n) => QUBITS[n].c)));
        const y = at(Math.min(...qubits.map((n) => QUBITS[n].r)));
        if (face.kind === 'square') {
          rect(ctx, x, y, STEP + 1, STEP + 1, INK[mood]);
          rect(ctx, x + 1, y + 1, STEP - 1, STEP - 1, color);
          return;
        }
        // A half-face: a bump of three rows, the outer ones shorter.
        const out = face.side === 'up' || face.side === 'left' ? -1 : 1;
        for (let d = 1; d <= 3; d++) {
          const inset = d === 3 ? 3 : 1;
          const length = STEP + 1 - inset * 2;
          if (face.side === 'up' || face.side === 'down')
            rect(ctx, x + inset, y + d * out, length, 1, color);
          else rect(ctx, x + d * out, y + inset, 1, length, color);
        }
      });

      QUBITS.forEach(({ r, c }, i) => {
        const broken = since > 0 && i === qubit;
        rect(ctx, at(c) - 1, at(r) - 1, 3, 3, broken ? ERROR : INK[mood]);
        if (!broken) rect(ctx, at(c), at(r), 1, 1, '#ffffff');
      });
    },
  };
};
