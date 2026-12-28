import { useState } from 'react';
import { PixelIcon } from '@/components/PixelIcon';
import type { Box } from '@/scene/engine';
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
 * The button over the cat in a scene; petting it shows a heart. Its box is in
 * scene pixels, and the scene must be its positioned parent.
 */
export function PetCat({
  box,
  sceneW,
  sceneH,
  onPet,
  className,
}: {
  box: Box;
  sceneW: number;
  sceneH: number;
  onPet?: () => void;
  className?: string;
}) {
  const [pets, setPets] = useState(0);
  return (
    <button
      type="button"
      aria-label="Pet the cat"
      onClick={() => {
        setPets((n) => n + 1);
        onPet?.();
      }}
      style={boxStyle(box, sceneW, sceneH)}
      className={cn('absolute cursor-pointer', className)}
    >
      <span role="status" className="sr-only">
        {pets > 0 && 'The cat purrs.'}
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
    </button>
  );
}
