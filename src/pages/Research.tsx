import { PageTop } from '@/components/PageTop';
import { PetCat } from '@/components/PetCat';
import { PixelScene } from '@/components/PixelScene';
import { SurfaceCodeFigure } from '@/components/SurfaceCodeFigure';
import { awardsData, dissertationData, educationData } from '@/data/research';
import { LATTICE_H, LATTICE_LABEL, LATTICE_W, lattice } from '@/scene/lattice';
import {
  RADCLIFFE_CAT_BOX,
  RADCLIFFE_H,
  RADCLIFFE_LABEL,
  RADCLIFFE_W,
  radcliffe,
} from '@/scene/radcliffe';
import {
  UC_H,
  UC_LABEL,
  UC_W,
  universityCollege,
} from '@/scene/universityCollege';
import { cn } from '@/utils/cn';
import { pageMeta } from '@/utils/meta';

export const meta = () =>
  pageMeta({
    title: 'Research and education of Sinan Li',
    description:
      'An Oxford MSc dissertation on quantum error correction, with the Python simulations behind it, and a BSc from the University of Toronto.',
    path: '/research',
  });

/** At 4× and up to 10×, whole numbers all the way. */
const SIZE =
  'h-32 w-52 min-[22.5rem]:h-40 min-[22.5rem]:w-65 min-[24.375rem]:h-48 min-[24.375rem]:w-78 md:h-40 md:w-65 lg:h-64 lg:w-104 xl:h-80 xl:w-130';

const SCENES: Record<string, React.ReactNode> = {
  oxford: (
    <div className={cn('relative', SIZE)}>
      <PixelScene
        scene={radcliffe}
        width={RADCLIFFE_W}
        height={RADCLIFFE_H}
        label={RADCLIFFE_LABEL}
        className="h-full w-full"
      />
      <PetCat
        spot="research"
        box={RADCLIFFE_CAT_BOX}
        sceneW={RADCLIFFE_W}
        sceneH={RADCLIFFE_H}
      />
    </div>
  ),
  uoft: (
    <PixelScene
      scene={universityCollege}
      width={UC_W}
      height={UC_H}
      label={UC_LABEL}
      className={SIZE}
    />
  ),
};

export default function Research() {
  const { title, abstract, supervisor, tools, institution, year } =
    dissertationData;
  return (
    <>
      <PageTop
        title="Research and education"
        object={
          <PixelScene
            scene={lattice}
            width={LATTICE_W}
            height={LATTICE_H}
            label={LATTICE_LABEL}
            // 4×, and 6× from md.
            className="h-33 w-27 md:h-49.5 md:w-40.5"
          />
        }
      />

      <div className="container-page">
        <section className="grid gap-x-8 gap-y-10 pt-14 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-5">
            <h2 className="heading-section">{title}</h2>
            <p className="meta mt-3">
              MSc dissertation, {institution}, {year}. Supervised by{' '}
              {supervisor}.
            </p>
            {abstract.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-[60ch]">
                {paragraph}
              </p>
            ))}
            <p className="meta mt-5">{tools.join(', ')}</p>
          </div>
          <div className="lg:col-span-7">
            <SurfaceCodeFigure />
          </div>
        </section>

        <section aria-labelledby="education" className="pt-20 md:pt-28">
          <h2 id="education" className="heading-section">
            Education
          </h2>
          <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {educationData.map((item) => (
              <li key={item.id}>
                <div className="frame w-fit">{SCENES[item.id]}</div>
                <h3 className="heading-item mt-5">{item.institution}</h3>
                <p className="mt-1 font-bold">{item.degree}</p>
                <p className="meta mt-1">{item.period}</p>
                <p className="mt-3 max-w-[52ch]">{item.details}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="awards"
          className="grid gap-x-8 gap-y-6 pt-14 md:grid-cols-12 md:pt-20"
        >
          <h2 id="awards" className="heading-section md:col-span-4">
            Awards
          </h2>
          <ul className="md:col-span-8">
            {awardsData.map((award) => (
              <li
                key={award.title}
                className="border-t border-rule py-4 first:border-t-0 first:pt-0 md:first:pt-1"
              >
                <p className="font-bold">{award.title}</p>
                <p className="meta">
                  {award.issuer}, {award.year}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
