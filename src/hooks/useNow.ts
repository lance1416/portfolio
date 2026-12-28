import { useSyncExternalStore } from 'react';
import { nowMonthPosition } from '@/utils/months';

declare const __BUILD_DATE__: string | undefined;

const noChange = () => () => {};
const built = () =>
  nowMonthPosition(
    typeof __BUILD_DATE__ === 'string' ? new Date(__BUILD_DATE__) : undefined,
  );

/**
 * Today as a month position. Prerendered HTML holds the build date, so
 * hydration starts from that and then moves to the visitor's today.
 */
export function useNow() {
  return useSyncExternalStore(noChange, () => nowMonthPosition(), built);
}
