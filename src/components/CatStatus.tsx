import { PixelScene } from '@/components/PixelScene';
import { catPortrait, PORTRAIT_H, PORTRAIT_W } from '@/scene/catPortrait';
import { CAT_HINTS, CAT_SPOTS, useCatsFound } from '@/utils/cats';

/** The terminal's `cat` with nothing to print: the cat, and where it hides. */
export function CatStatus() {
  const found = useCatsFound();
  return (
    <div className="my-1 flex flex-wrap items-start gap-4">
      <PixelScene
        scene={catPortrait}
        width={PORTRAIT_W}
        height={PORTRAIT_H}
        label="Yuyuan, a lilac British Shorthair, in pixel art"
        className="h-[60px] w-[65px] shrink-0"
      />
      <div>
        <p className="text-zinc-100">
          Yuyuan, found in {found.length} of {CAT_SPOTS.length} places
        </p>
        <ul>
          {CAT_SPOTS.map((spot) => {
            const done = found.includes(spot);
            return (
              <li key={spot} className={done ? 'text-zinc-100' : undefined}>
                {done ? '[x]' : '[ ]'} {CAT_HINTS[spot]}
              </li>
            );
          })}
        </ul>
        {found.length === CAT_SPOTS.length && (
          <p className="mt-1 text-zinc-100">Yuyuan has moved in.</p>
        )}
      </div>
    </div>
  );
}
