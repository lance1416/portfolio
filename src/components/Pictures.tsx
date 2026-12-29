import { useState } from 'react';
import { ProjectImage } from '@/components/ProjectImage';
import type { ProjectImage as Image } from '@/data/projects';
import { cn } from '@/utils/cn';

const small = ({ name, widths }: Image) =>
  `/projects/${name}-${widths[0]}.webp`;

/** A project's pictures: one in a large frame, and all of them small below. */
export function Pictures({ id, images }: { id: string; images: Image[] }) {
  const [current, setCurrent] = useState(images[0]);
  const [first] = images;
  return (
    <figure>
      <div className="frame">
        <div
          // The first picture's shape for all, so nothing below ever moves. The
          // small file is already here, and shows until the large one is.
          style={{
            aspectRatio: `${Math.max(...first.widths)} / ${first.height}`,
            backgroundImage: `url(${small(current)})`,
          }}
          className="bg-wall bg-contain bg-center bg-no-repeat"
        >
          <ProjectImage
            key={current.name}
            id={id}
            image={current}
            sizes="(min-width: 1248px) 1120px, 90vw"
            eager
            className="h-full w-full object-contain"
          />
        </div>
      </div>
      {images.length > 1 && (
        <>
          <figcaption
            aria-live="polite"
            className="mt-5 min-h-[2lh] sm:min-h-0"
          >
            {current.caption}
          </figcaption>
          <ul
            aria-label="Pictures"
            className="no-print mt-4 grid grid-cols-4 gap-3 sm:flex sm:gap-5"
          >
            {images.map((image) => {
              const shown = image === current;
              return (
                <li key={image.name} className="sm:w-40">
                  <button
                    type="button"
                    aria-label={image.caption}
                    aria-current={shown || undefined}
                    onClick={() => setCurrent(image)}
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
