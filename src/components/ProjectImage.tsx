import { useViewTransitionState } from 'react-router';
import { type ProjectImage as Image, projectPath } from '@/data/projects';

/**
 * A project's screenshot, from the narrowest file that's sharp enough. On the
 * way between Home and its page it's named, so the browser moves one to
 * the other instead of crossfading.
 */
export function ProjectImage({
  id,
  image,
  sizes,
  eager,
  hidden,
  placeholder,
  className,
}: {
  id: string;
  image: Image;
  sizes: string;
  eager?: boolean;
  /** Not the one that travels, and nothing to a screen reader. */
  hidden?: boolean;
  /** A file to show until this one has loaded. */
  placeholder?: string;
  className?: string;
}) {
  const toOrFromHome = useViewTransitionState('/');
  const travelling =
    useViewTransitionState(projectPath(id)) && toOrFromHome && !hidden;
  const src = (w: number) => `/projects/${image.name}-${w}.webp`;
  const widest = Math.max(...image.widths);
  return (
    <img
      src={src(widest)}
      srcSet={image.widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={widest}
      height={image.height}
      alt={image.alt}
      aria-hidden={hidden || undefined}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{
        viewTransitionName: travelling ? 'project-image' : undefined,
        background:
          placeholder && `url(${placeholder}) center / contain no-repeat`,
      }}
      className={className}
    />
  );
}
