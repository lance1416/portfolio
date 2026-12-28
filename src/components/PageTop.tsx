import type { ReactNode } from 'react';

/**
 * The top of every page: the wall above the desk, ending at the desk's edge.
 * `object` stands on the edge, to the right of the title (under it on phones).
 */
export function PageTop({
  title,
  children,
  object,
}: {
  title: string;
  children?: ReactNode;
  object?: ReactNode;
}) {
  return (
    <header>
      <div className="bg-wall">
        <div className="container-page flex flex-col gap-x-12 pt-10 md:pt-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[42rem] pb-10 md:pb-14">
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
