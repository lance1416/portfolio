import { Link } from 'react-router';
import { boxStyle, PetCat } from '@/components/PetCat';
import { PixelScene } from '@/components/PixelScene';
import { SCENE_H, SCENE_W } from '@/scene/engine';
import {
  CAT_BOX,
  SIGNPOST_LABEL,
  SIGNS,
  signBox,
  signpost,
} from '@/scene/signpost';
import { pageMeta } from '@/utils/meta';

export const meta = () =>
  pageMeta({
    title: 'Page not found, Sinan Li',
    description: 'There’s nothing at this address.',
  });

export default function NotFound() {
  return (
    <div className="wall-page bg-wall">
      <div className="container-page flex flex-col gap-12 pt-10 md:pt-16 xl:flex-row xl:justify-between">
        <div>
          <h1 className="heading-page">Page not found</h1>
          <p className="lead mt-4">
            There’s nothing at this address. Follow a sign, or start again from
            the beginning.
          </p>
          <Link to="/" viewTransition className="btn mt-6">
            Go to home
          </Link>
        </div>
        {/* The boards are real links to the pages they name. */}
        <div className="max-md:-mx-5 md:frame md:w-fit md:shrink-0">
          <div className="relative aspect-video w-full md:h-81 md:w-144 lg:h-108 lg:w-192">
            <PixelScene
              scene={signpost}
              width={SCENE_W}
              height={SCENE_H}
              label={SIGNPOST_LABEL}
              className="h-full w-full"
            />
            {SIGNS.map((sign) => (
              <Link
                key={sign.to}
                to={sign.to}
                viewTransition
                aria-label={sign.name}
                style={boxStyle(signBox(sign), SCENE_W, SCENE_H)}
                // The pseudo-element makes a board finger-sized on phones.
                className="absolute outline-white after:absolute after:inset-x-0 after:-inset-y-1 hover:bg-white/20"
              />
            ))}
            <PetCat
              spot="notFound"
              box={CAT_BOX}
              sceneW={SCENE_W}
              sceneH={SCENE_H}
              className="outline-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
