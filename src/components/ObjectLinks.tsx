import { Link } from 'react-router';
import { boxStyle } from '@/components/PetCat';
import { type Placed, raise } from '@/scene/workbench';

/**
 * A link over each object of a desk scene, which shows its name on hover and
 * focus. The scene must be their positioned parent.
 */
export function ObjectLinks({
  objects,
  width,
  height,
  link,
}: {
  objects: Placed[];
  width: number;
  height: number;
  link: (id: string) => { to: string; name?: string; onClick?: () => void };
}) {
  return objects.map(({ id, box }) => {
    const { to, name, onClick } = link(id);
    return (
      <Link
        key={id}
        to={to}
        viewTransition={!to.startsWith('#')}
        onClick={onClick}
        onMouseEnter={() => raise(id)}
        onMouseLeave={() => raise(null)}
        onFocus={() => raise(id)}
        onBlur={() => raise(null)}
        style={boxStyle(box, width, height)}
        className="group absolute"
      >
        <span className="absolute bottom-full left-0 pb-2 text-meta font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
          {name}
        </span>
      </Link>
    );
  });
}
