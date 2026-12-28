import { cn } from '@/utils/cn';

/**
 * The shadow under a shelf, with a light in it: on if `lit`, or when a link in
 * the `group` around it is pointed at.
 */
export const ShelfLight = ({ lit }: { lit?: boolean }) => (
  <div className="absolute inset-x-0 top-0 flex h-2 justify-center bg-black/20 md:h-3">
    <div
      className={cn(
        'h-1.5 w-1/2 transition-colors duration-100 md:h-2',
        lit
          ? 'bg-lamp-bright'
          : 'bg-brass group-has-[a:hover,a:focus-visible]:bg-lamp-bright',
      )}
    />
  </div>
);
