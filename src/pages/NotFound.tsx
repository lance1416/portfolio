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
    <div className="not-found bg-wall">
      <div className="container-page pt-10 pb-12 md:pt-16">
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
      <div className="relative mx-auto aspect-video w-full max-w-288">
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
  );
}
