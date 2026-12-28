import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useAnimations } from '@/hooks/useAnimations';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import {
  CHECKS,
  drawError,
  duration,
  type FigureLayout,
  facePath,
  type Ink,
  outputEnd,
  type Point,
  QUBITS,
  ROW,
  STACK,
  settleTime,
  trippedBy,
} from '@/scene/surfaceCode';
import { cn } from '@/utils/cn';

/** ZX spider colours, as PyZX draws them. */
const SPIDER = { Z: '#ccffcc', X: '#ff8888' };

/**
 * How strongly the lattice's faces take their spider colour: stronger on
 * dark, where a faint pastel tint over near-black turns muddy.
 */
const FACE_OPACITY = {
  light: { Z: 0.3, X: 0.45 },
  dark: { Z: 0.65, X: 0.55 },
};

/** The order the button walks the qubits in: centre first, then about. */
const ORDER = [4, 0, 5, 7, 3, 2, 8, 1, 6];

type Fault = { qubit: number; run: number };

/** Names the qubit, so the line changes on every press. */
const status = ({ qubit }: Fault) =>
  `Qubit ${qubit + 1} of 9: ${trippedBy(qubit).length === 1 ? 'one check notices' : 'two checks notice'}.`;

/**
 * The canvas over Fig. 1 that plays an X error through it
 * (`scene/surfaceCode`). With reduced motion it shows where it ends up.
 */
function ErrorLayer({
  error,
  layout,
}: {
  error: Fault | null;
  layout: FigureLayout;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { playing } = useAnimations();
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const ink: Ink = {
      ink: isDark ? '#eef1f8' : '#1b1e31',
      fill: SPIDER,
      glow: isDark ? '#ff8888' : '#e0524f',
      font: getComputedStyle(canvas).fontFamily,
    };
    const draw = (t: number | null) => {
      const dpr = window.devicePixelRatio || 1;
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (t === null || !error) return;
      ctx.setTransform(w / layout.w, 0, 0, h / layout.h, 0, 0);
      drawError(ctx, error.qubit, t, ink, layout);
    };

    if (!error) {
      draw(null);
      return;
    }
    if (!playing) {
      draw(settleTime + 0.6);
      return;
    }
    let start = 0;
    let frame = 0;
    const loop = (now: number) => {
      start ||= now;
      const t = (now - start) / 1000;
      if (t >= duration) {
        draw(null);
        return;
      }
      draw(t);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [error, isDark, playing, layout]);

  return (
    // Hidden from screen readers on a wrapper: Biome counts a canvas as
    // interactive. The status line under the button says what it shows.
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <canvas ref={ref} className="block h-full w-full font-mono" />
    </div>
  );
}

/**
 * The distance-3 surface code, and a state of it as a phase-free ZX-diagram:
 * a green Z spider per data qubit, a red X spider per Z-check joined to that
 * check's qubits. The lattice tints each face in the colour its check takes in
 * the diagram, so the two panels line up.
 *
 * The button (or a click on a qubit) puts an X error on a qubit: its Z-checks
 * light up on the lattice while, in the diagram, the π copies through the
 * qubit's spider into theirs.
 */
export function SurfaceCodeFigure() {
  const { isDark } = useTheme();
  // Side by side, both panels shrink to slivers on a phone: stack them there.
  const layout = useMediaQuery('(max-width: 639px)') ? STACK : ROW;
  const [error, setError] = useState<Fault | null>(null);
  const put = (qubit: number) =>
    setError((e) => ({ qubit, run: (e?.run ?? 0) + 1 }));
  const next = () =>
    put(
      ORDER[error ? (ORDER.indexOf(error.qubit) + 1) % ORDER.length : 0] ?? 0,
    );

  const ink = 'stroke-ink';
  const label = 'fill-muted text-[13px] font-medium';
  const at = ([x, y]: Point) => `translate(${x} ${y})`;

  return (
    <figure className="bg-inset p-5 md:p-8">
      <p className="font-bold">Break a qubit and see which checks notice.</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button
          type="button"
          onClick={next}
          className="btn-plain cursor-pointer hover:bg-page"
        >
          Put an X error on a qubit
        </button>
        <p role="status" className="meta min-h-6">
          {error && status(error)}
        </p>
      </div>

      <div
        className={cn(
          'relative mx-auto mt-8',
          layout === STACK ? 'max-w-64' : 'max-w-2xl',
        )}
      >
        <svg
          viewBox={`0 0 ${layout.w} ${layout.h}`}
          role="img"
          aria-label="The distance-3 surface code: nine data qubits on a lattice whose faces alternate between X-checks and Z-checks. Beside it, the same code as a ZX-diagram: a green Z spider on each qubit, and a red X spider for each Z-check, joined to that check's qubits."
          className="block w-full overflow-visible"
          fill="none"
          strokeWidth={1.5}
        >
          {/* The lattice: faces tinted by the colour their check takes in
              the diagram, qubits on the corners. */}
          <g transform={at(layout.lattice)}>
            <text x={130} y={14} textAnchor="middle" className={label}>
              Surface code
            </text>
            {CHECKS.map((check) => (
              <path
                key={facePath(check.face)}
                d={facePath(check.face)}
                fill={check.type === 'Z' ? SPIDER.X : SPIDER.Z}
                fillOpacity={
                  FACE_OPACITY[isDark ? 'dark' : 'light'][check.type]
                }
                className={cn(ink, 'stroke-1')}
              />
            ))}
            {QUBITS.map((qubit, i) => (
              // A pointer-only shortcut; the button is the real control.
              // biome-ignore lint/a11y/noStaticElementInteractions: see above
              <circle
                key={qubit.at.join()}
                cx={qubit.at[0]}
                cy={qubit.at[1]}
                r={5}
                onClick={() => put(i)}
                className={cn('cursor-pointer fill-page', ink)}
              />
            ))}
          </g>

          {/* The ZX-diagram: a Z spider per qubit with its output, an X
              spider per Z-check joined to that check's qubits. */}
          <g transform={at(layout.zx)}>
            <text x={130} y={14} textAnchor="middle" className={label}>
              The same code as a ZX-diagram
            </text>
            {CHECKS.map(({ spider, qubits }) =>
              spider
                ? qubits.map((i) => (
                    <path
                      key={`${spider.join()}-${i}`}
                      d={`M ${spider.join(' ')} L ${QUBITS[i]?.at.join(' ')}`}
                      className={ink}
                    />
                  ))
                : null,
            )}
            {QUBITS.map((qubit, i) => (
              <g key={qubit.at.join()} className={ink}>
                <path
                  d={`M ${qubit.at.join(' ')} L ${outputEnd(i).join(' ')}`}
                />
                <circle
                  cx={qubit.at[0]}
                  cy={qubit.at[1]}
                  r={8}
                  fill={SPIDER.Z}
                />
              </g>
            ))}
            {CHECKS.map(({ spider }) =>
              spider ? (
                <circle
                  key={spider.join()}
                  cx={spider[0]}
                  cy={spider[1]}
                  r={8}
                  fill={SPIDER.X}
                  className={ink}
                />
              ) : null,
            )}
          </g>
        </svg>
        <ErrorLayer error={error} layout={layout} />
      </div>

      <figcaption className="meta mt-6 max-w-[62ch]">
        Nine qubits protect one. Each coloured face is a check on the qubits at
        its corners. In the diagram, an X error copies through its qubit’s green
        node into exactly the red checks it trips.
      </figcaption>
    </figure>
  );
}
