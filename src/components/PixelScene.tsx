import { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useAnimations } from '@/hooks/useAnimations';
import type { Mood, SceneFactory } from '@/scene/engine';
import { cn } from '@/utils/cn';

/** Frames are drawn at most this often: it's pixel art. */
const FRAME_MS = 1000 / 20;

/** How far into a scene its first (or only) frame is, in seconds. */
const OPENING = 3;

/**
 * A pixel scene (`src/scene/`) on a canvas: `night` in the dark theme, `dusk`
 * in the light one. It moves only while on screen and while animations are on
 * (`useAnimations`); otherwise it's a still. Size it with a whole-number
 * multiple of its pixels. Without a `label` it's decoration.
 */
export function PixelScene({
  scene: create,
  width,
  height,
  label,
  mood,
  className,
}: {
  /** A stable factory (module-level), or the scene restarts. */
  scene: SceneFactory;
  width: number;
  height: number;
  label?: string;
  /** For a scene whose background doesn't follow the theme. */
  mood?: Mood;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const { playing } = useAnimations();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const scene = create(ctx, mood ?? (isDark ? 'night' : 'dusk'));
    for (let i = 0; i < OPENING * 20; i++) scene.update(1 / 20);
    scene.render();
    if (!playing) return;

    let frame = 0;
    let last = 0;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      // Clamped, so a stalled tab doesn't fling everything forward.
      scene.update(Math.min((now - last) / 1000, 0.1));
      scene.render();
      last = now;
    };
    // rAF already sleeps in background tabs; this covers scrolled-away scenes.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [create, isDark, mood, playing]);

  return (
    <canvas
      ref={ref}
      width={width}
      height={height}
      {...(label
        ? { role: 'img', 'aria-label': label }
        : { 'aria-hidden': true })}
      className={cn('pixels block max-w-none', className)}
    />
  );
}
