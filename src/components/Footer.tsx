import { PetCat } from '@/components/PetCat';
import { PixelScene } from '@/components/PixelScene';
import { useCommandPalette } from '@/context/CommandPaletteContext';
import { useTerminal } from '@/context/TerminalContext';
import { profile } from '@/data/profile';
import { NAP_H, NAP_W, nap, wake } from '@/scene/nap';

const item =
  'inline-flex min-h-11 cursor-pointer items-center font-bold underline decoration-1 underline-offset-4 hover:decoration-2';

/** Contact, with the cat asleep on its top edge. */
export function Footer() {
  const { open } = useCommandPalette();
  const { openTerminal } = useTerminal();
  return (
    <footer className="no-print">
      <div className="container-page pt-24 md:pt-32">
        <div className="relative ml-auto h-14 w-17">
          <PixelScene
            scene={nap}
            width={NAP_W}
            height={NAP_H}
            className="h-14 w-17"
          />
          <PetCat
            box={{ x: 0, y: 4, w: NAP_W - 4, h: NAP_H - 4 }}
            sceneW={NAP_W}
            sceneH={NAP_H}
            onPet={wake}
          />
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
              <a href={profile.resumeUrl} className={item}>
                Résumé
              </a>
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
