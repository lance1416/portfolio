import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ProjectImage } from '@/components/ProjectImage';
import type { ProjectImage as Image } from '@/data/projects';
import { useAnimations } from '@/hooks/useAnimations';
import { cn } from '@/utils/cn';

/** How long each picture stays up, when they change by themselves. */
const STAY_MS = 6000;

const small = ({ name, widths }: Image) =>
  `/projects/${name}-${widths[0]}.webp`;

/**
 * A project's pictures: one in a large frame, and all of them small below.
 * They take turns in the frame while it's on screen and animations are on
 * (`useAnimations`). They wait while someone points at them, and stop once
 * someone picks one.
 */
export function Pictures({ id, images }: { id: string; images: Image[] }) {
  const [first] = images;
  const [current, setCurrent] = useState(first);
  const [turning, setTurning] = useState(images.length > 1);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const { playing } = useAnimations();
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(!!entry?.isIntersecting),
      { threshold: 0.5 },
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!turning || !playing || !onScreen || held) return;
    const next = images[(images.indexOf(current) + 1) % images.length];
    const timer = setTimeout(() => setCurrent(next), STAY_MS);
    return () => clearTimeout(timer);
  }, [turning, playing, onScreen, held, images, current]);

  // A mouse only: a tap would hold them until the next tap elsewhere.
  const hold = {
    onPointerEnter: (e: React.PointerEvent) =>
      setHeld(e.pointerType === 'mouse'),
    onPointerLeave: () => setHeld(false),
  };
  const TurnIcon = turning ? Pause : Play;
  const turnLabel = turning ? 'Pause pictures' : 'Play pictures';

  return (
    <figure>
      <div ref={frame} className="frame" {...hold}>
        <div
          // The first picture's shape for all, so nothing below ever moves.
          style={{
            aspectRatio: `${Math.max(...first.widths)} / ${first.height}`,
          }}
          className="relative bg-wall"
        >
          {images.map((image) => (
            <ProjectImage
              key={image.name}
              id={id}
              image={image}
              sizes="(min-width: 1248px) 1120px, 90vw"
              eager={image === first}
              hidden={image !== current}
              // The small file is already here, and shows until the large is.
              placeholder={small(image)}
              className={cn(
                'absolute inset-0 h-full w-full object-contain',
                // The new one fades in over the old, which then goes.
                image === current
                  ? 'z-1 transition-opacity duration-500'
                  : 'invisible opacity-0 transition-all delay-500 duration-0',
              )}
            />
          ))}
        </div>
      </div>
      {images.length > 1 && (
        <>
          <div className="mt-3 flex items-start justify-between gap-4">
            <figcaption
              // Quiet while they change by themselves.
              aria-live={turning && playing ? 'off' : 'polite'}
              className="min-h-[2lh] pt-2 sm:min-h-0"
            >
              {current.caption}
            </figcaption>
            {playing && (
              <button
                type="button"
                onClick={() => setTurning(!turning)}
                aria-label={turnLabel}
                title={turnLabel}
                className="no-print -mr-3 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded hover:bg-wall"
              >
                <TurnIcon aria-hidden="true" className="size-5" />
              </button>
            )}
          </div>
          <ul
            aria-label="Pictures"
            className="no-print mt-4 grid grid-cols-4 gap-3 sm:flex sm:gap-5"
            {...hold}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
          >
            {images.map((image) => {
              const shown = image === current;
              return (
                <li key={image.name} className="sm:w-40">
                  <button
                    type="button"
                    aria-label={image.caption}
                    aria-current={shown || undefined}
                    onClick={() => {
                      setCurrent(image);
                      setTurning(false);
                    }}
                    className="group block w-full cursor-pointer p-0.5"
                  >
                    <span className="frame-small block">
                      <img
                        src={small(image)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="aspect-16/10 w-full object-cover"
                      />
                    </span>
                    <span
                      className={cn(
                        'mt-2 block h-1',
                        shown ? 'bg-ink' : 'group-hover:bg-rule',
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </figure>
  );
}
