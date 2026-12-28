import { useSyncExternalStore } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { readStored, writeStored } from '@/utils/storage';

const KEY = 'portfolio-animations';
const listeners = new Set<() => void>();
let paused: boolean | null = null;

const isPaused = () => {
  paused ??= readStored(KEY) === 'paused';
  return paused;
};

function setPaused(next: boolean) {
  paused = next;
  writeStored(KEY, next ? 'paused' : 'playing');
  for (const listener of listeners) listener();
}

/**
 * Whether the pixel scenes should move. One switch for the whole site (WCAG
 * 2.2.2), remembered between visits; the system's reduced-motion setting
 * always wins, and then there's nothing to switch.
 */
export function useAnimations() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const stopped = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    isPaused,
    () => false,
  );
  return {
    playing: !reduced && !stopped,
    reduced,
    toggle: () => setPaused(!stopped),
  };
}
