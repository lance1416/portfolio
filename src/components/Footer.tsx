import { Link } from 'react-router';
import { PetCat } from '@/components/PetCat';
import { PixelIcon } from '@/components/PixelIcon';
import { PixelScene } from '@/components/PixelScene';
import { useCommandPalette } from '@/context/CommandPaletteContext';
import { useTerminal } from '@/context/TerminalContext';
import { RESUME } from '@/data/navigation';
import { profile } from '@/data/profile';
import { NAP_BOX, NAP_H, NAP_W, nap, wake } from '@/scene/nap';
import { CAT_SPOTS, useCatsFound } from '@/utils/cats';
import { cn } from '@/utils/cn';

const item =
  'inline-flex min-h-11 cursor-pointer items-center font-bold underline decoration-1 underline-offset-4 hover:decoration-2';

const PAW = ['.#.#.', '#...#', '.###.', '#####', '.###.'];

/**
 * What's on the footer's top edge: nothing, until the cat has been found
 * once; then a paw print per hiding place, filled in as they're found; then,
 * with all of them found, the cat itself, moved in.
 */
function CatCorner() {
  const found = useCatsFound();
  if (found.length === CAT_SPOTS.length) {
    return (
      <div className="relative h-14 w-17">
        <PixelScene
          scene={nap}
          width={NAP_W}
          height={NAP_H}
          className="h-14 w-17"
        />
        <PetCat box={NAP_BOX} sceneW={NAP_W} sceneH={NAP_H} onPet={wake} />
      </div>
    );
  }
  if (!found.length) return null;
  return (
    <p className="meta flex items-center gap-3 pb-3">
      Yuyuan: {found.length} of {CAT_SPOTS.length} found
      <span aria-hidden="true" className="flex gap-1.5">
        {CAT_SPOTS.map((spot) => (
          <PixelIcon
            key={spot}
            bitmap={PAW}
            className={cn('size-[15px]', !found.includes(spot) && 'opacity-30')}
          />
        ))}
      </span>
    </p>
  );
}

/** Contact, on the desk. */
export function Footer() {
  const { open } = useCommandPalette();
  const { openTerminal } = useTerminal();
  return (
    <footer className="no-print">
      <div className="container-page pt-24 md:pt-32">
        <div className="flex h-14 items-end justify-end">
          <CatCorner />
        </div>
      </div>
      <div className="desk-edge" />
      <div className="bg-wall">
        <div className="container-page py-12 md:py-16">
          <h2 className="heading-section">Get in touch</h2>
          <p className="mt-4">
            <a
              href={`mailto:${profile.email}`}
              className="link inline-block py-1 text-lead font-bold break-all md:text-2xl"
            >
              {profile.email}
            </a>
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-7">
            <li>
              <a href={profile.links.github} className={item}>
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.links.linkedin} className={item}>
                LinkedIn
              </a>
            </li>
            <li>
              <Link to={RESUME.path} viewTransition className={item}>
                {RESUME.name}
              </Link>
            </li>
            <li>
              <button type="button" onClick={open} className={item}>
                Search
              </button>
            </li>
            <li>
              <button
                id="open-terminal"
                type="button"
                onClick={openTerminal}
                className={item}
              >
                Open the terminal
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
