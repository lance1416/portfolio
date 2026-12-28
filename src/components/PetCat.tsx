import { useState } from 'react';
import { PixelIcon } from '@/components/PixelIcon';
import type { Box } from '@/scene/engine';
import { CAT_SPOTS, type CatSpot, findCat, useCatsFound } from '@/utils/cats';
import { cn } from '@/utils/cn';

const HEART = [
  '.##.##.',
  '#######',
  '#######',
  '.#####.',
  '..###..',
  '...#...',
];

/** Places an overlay on a box of a scene, in percentages of the scene. */
export const boxStyle = (b: Box, sceneW: number, sceneH: number) => ({
  left: `${(b.x / sceneW) * 100}%`,
  top: `${(b.y / sceneH) * 100}%`,
  width: `${(b.w / sceneW) * 100}%`,
  height: `${(b.h / sceneH) * 100}%`,
});

/**
 * The button over the cat in a scene. Petting it shows a heart and, the first
 * time in each hiding place (`spot`), how many have been found. Its box is in
 * scene pixels, and the scene must be its positioned parent.
 */
export function PetCat({
  spot,
  box,
  sceneW,
  sceneH,
  onPet,
  className,
}: {
  spot?: CatSpot;
  box: Box;
  sceneW: number;
  sceneH: number;
  onPet?: () => void;
  className?: string;
}) {
  const [pets, setPets] = useState(0);
  // Which pet was the find, if one was.
  const [foundOn, setFoundOn] = useState(0);
  const found = useCatsFound();
  const count = `${found.length} of ${CAT_SPOTS.length} found`;
  const justFound = pets > 0 && foundOn === pets;
  return (
    <button
      type="button"
      aria-label="Pet the cat"
      onClick={() => {
        if (spot && !found.includes(spot)) {
          findCat(spot);
          setFoundOn(pets + 1);
        }
        setPets(pets + 1);
        onPet?.();
      }}
      style={boxStyle(box, sceneW, sceneH)}
      className={cn('absolute cursor-pointer', className)}
    >
      <span role="status" className="sr-only">
        {pets > 0 && 'The cat purrs.'}
        {justFound && ` You found Yuyuan: ${count}.`}
      </span>
      {pets > 0 && (
        // Keyed by count, so each pet replays it.
        <span
          key={pets}
          className="absolute -top-6 left-1/2 -translate-x-1/2 animate-heart"
        >
          <PixelIcon
            bitmap={HEART}
            fill="#d9485f"
            className="h-[18px] w-[21px]"
          />
        </span>
      )}
      {justFound && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-full mb-7 animate-found border border-rule bg-page px-2 pt-0.5 text-meta font-bold whitespace-nowrap text-ink"
        >
          {count}
        </span>
      )}
    </button>
  );
}
