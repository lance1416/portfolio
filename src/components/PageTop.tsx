import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

/**
 * The top of every page: the wall above the desk, ending at the desk's edge.
 * `back` is a sub-page's link to the page it belongs to, above the title.
 * `object` stands on the edge, to the right of the title (under it on phones).
 */
export function PageTop({
  title,
  back,
  children,
  object,
}: {
  title: string;
  back?: ReactNode;
  children?: ReactNode;
  object?: ReactNode;
}) {
  return (
    <header>
      <div className="bg-wall">
        <div
          className={cn(
            'container-page flex flex-col gap-x-12 lg:flex-row lg:items-end lg:justify-between',
            back ? 'pt-2 md:pt-4' : 'pt-10 md:pt-16',
          )}
        >
          <div className="max-w-[42rem] pb-10 md:pb-14">
            {back && <div className="mb-1">{back}</div>}
            <h1 className="heading-page">{title}</h1>
            {children}
          </div>
          {object && <div className="shrink-0 self-end">{object}</div>}
        </div>
      </div>
      <div className="desk-edge" />
    </header>
  );
}
