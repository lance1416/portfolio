import { useSyncExternalStore } from 'react';

/** Live `matchMedia` result for `query`. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    // Prerendered HTML can't know the screen: nothing matches until hydration.
    () => false,
  );
}
