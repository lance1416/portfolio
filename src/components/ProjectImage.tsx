import { useViewTransitionState } from 'react-router';
import { type ProjectImage as Image, projectPath } from '@/data/projects';
import { cn } from '@/utils/cn';

/**
 * A project's screenshot, from the narrowest file that's sharp enough. On the
 * way between its row and its page it's named, so the browser moves one to
 * the other instead of crossfading.
 */
export function ProjectImage({
  id,
  image,
  sizes,
  eager,
  className,
}: {
  id: string;
  image: Image;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const travelling = useViewTransitionState(projectPath(id));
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
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ viewTransitionName: travelling ? 'project-image' : undefined }}
      className={cn('border border-rule', className)}
    />
  );
}
