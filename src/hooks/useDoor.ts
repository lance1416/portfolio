import { useViewTransitionState } from 'react-router';

/**
 * Names the parts that move on the way between a project's compartment in the
 * cabinet and the top of its page: the `lining`, the `object` in front of it,
 * and the page's `words` (see index.css). `other` is the path of the other end.
 */
export function useDoor(other: string) {
  const active = useViewTransitionState(other);
  const name = (part: string) => ({
    viewTransitionName: active ? part : undefined,
  });
  return {
    lining: name('lining'),
    object: name('object'),
    words: name('words'),
  };
}
