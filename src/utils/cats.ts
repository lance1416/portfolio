import { useSyncExternalStore } from 'react';
import { readStored, writeStored } from '@/utils/storage';

/**
 * Yuyuan hides around the site; petting the cat counts it as found there.
 * Finds are kept in this browser and go nowhere else.
 */
export const CAT_SPOTS = [
  'home',
  'projects',
  'ctws',
  'kidneyos',
  'evogami',
  'research',
  'notFound',
] as const;
export type CatSpot = (typeof CAT_SPOTS)[number];

/** Where to look, for the terminal's `cat`. */
export const CAT_HINTS: Record<CatSpot, string> = {
  home: 'on a desk, too close to a mug',
  projects: 'asleep where the next project will go',
  ctws: 'waiting for the toast to pop',
  kidneyos: 'picking a fight with a crab',
  evogami: 'under something folded out of paper',
  research: 'in Oxford, out of the rain',
  notFound: 'on a signpost, at a page that isn’t there',
};

const KEY = 'portfolio-cats';
const NONE: readonly CatSpot[] = [];
const listeners = new Set<() => void>();
let found: readonly CatSpot[] | null = null;

/** The spots found so far, in `CAT_SPOTS` order; the array is stable. */
function current(): readonly CatSpot[] {
  if (found) return found;
  let saved: unknown;
  try {
    saved = JSON.parse(readStored(KEY) ?? '[]');
  } catch {
    // A mangled value: start afresh.
  }
  found = Array.isArray(saved)
    ? CAT_SPOTS.filter((spot) => saved.includes(spot))
    : NONE;
  return found;
}

export function findCat(spot: CatSpot) {
  const before = current();
  if (before.includes(spot)) return;
  found = CAT_SPOTS.filter((s) => s === spot || before.includes(s));
  writeStored(KEY, JSON.stringify(found));
  for (const listener of listeners) listener();
}

export function useCatsFound() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    current,
    () => NONE,
  );
}
