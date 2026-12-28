import type { CSSProperties, ReactNode } from 'react';
import { ShelfLight } from '@/components/ShelfLight';
import { cn } from '@/utils/cn';

/**
 * The top of every page: the wall above the desk, ending at the desk's edge.
 * `back` is a sub-page's link to the page it belongs to, above the title.
 * `lined` makes it the inside of a cabinet's compartment: its lining, and the
 * names its parts move by (see useDoor).
 * `object` stands on the edge, to the right of the title (under it on phones).
 */
export function PageTop({
  title,
  back,
  lined,
  children,
  object,
}: {
  title: string;
  back?: ReactNode;
  lined?: {
    className?: string;
    style: CSSProperties;
    words: CSSProperties;
  };
  children?: ReactNode;
  object?: ReactNode;
}) {
  return (
    // The wall is behind a compartment too, while it opens.
    <div className="bg-wall">
      <header style={lined?.style}>
        {lined && <div className="h-2 bg-cabinet md:h-3" />}
        <div className={cn('relative', lined && 'lined', lined?.className)}>
          {lined && <ShelfLight lit />}
          <div
            className={cn(
              'container-page flex flex-col gap-x-12 lg:flex-row lg:items-end lg:justify-between',
              back ? 'pt-5 md:pt-7' : 'pt-10 md:pt-16',
            )}
          >
            <div style={lined?.words} className="max-w-[42rem] pb-10 md:pb-14">
              {back && <div className="mb-1">{back}</div>}
              <h1 className="heading-page">{title}</h1>
              {children}
            </div>
            {object && <div className="shrink-0 self-end">{object}</div>}
          </div>
        </div>
        <div className={cn('desk-edge', lined && 'shelf-edge')} />
      </header>
    </div>
  );
}
