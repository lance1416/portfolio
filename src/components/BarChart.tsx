import type { Chart } from '@/data/projects';

/** A few horizontal bars, each with its value in words. */
export function BarChart({ caption, bars }: Chart) {
  const max = Math.max(...bars.map((bar) => bar.value));
  return (
    <figure>
      <ul className="space-y-4 bg-inset p-5">
        {bars.map(({ label, value, unit }) => (
          <li key={label}>
            <p className="flex justify-between gap-4 font-bold">
              <span>{label}</span>{' '}
              <span>
                {value} {unit}
              </span>
            </p>
            <div
              aria-hidden="true"
              className="mt-1 h-6 bg-link"
              style={{
                width: `${(value / max) * 100}%`,
                printColorAdjust: 'exact',
              }}
            />
          </li>
        ))}
      </ul>
      <figcaption className="meta mt-3">{caption}</figcaption>
    </figure>
  );
}
