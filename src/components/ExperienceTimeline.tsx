import { type ExperienceItem, roleSpan } from '@/data/experience';
import { formatPeriod, yearOf } from '@/utils/months';

/**
 * Horizontal time axis with one bar per role, placed by real start and end
 * month, so overlaps read at a glance. The entries below say the same in
 * words, so it's one labelled picture to screen readers, and phones skip it.
 */
export function ExperienceTimeline({
  jobs,
  now,
}: {
  jobs: ExperienceItem[];
  now: number;
}) {
  const spans = jobs.map((job) => roleSpan(job, now));
  const start = yearOf(Math.min(...spans.map((s) => s.from))) * 12;
  const end = Math.max(...spans.map((s) => s.to));
  const pct = (month: number) => `${((month - start) / (end - start)) * 100}%`;

  const years: number[] = [];
  for (let m = start; m < end; m += 12) years.push(m);

  return (
    <div
      role="img"
      aria-label={`Timeline. ${jobs.map((job) => `${job.company}, ${formatPeriod(job.start, job.end)}`).join('. ')}.`}
      className="relative hidden pt-10 pb-16 md:block"
    >
      {years.map((m) => (
        <div
          key={m}
          className="absolute top-0 bottom-16 border-l border-rule"
          style={{ left: pct(m) }}
        >
          <span className="meta pl-2">{yearOf(m)}</span>
        </div>
      ))}
      <div className="absolute top-0 right-0 bottom-16 border-r-2 border-ink">
        <span className="pr-2 text-meta font-bold">Now</span>
      </div>
      {jobs.map((job, i) => {
        const span = spans[i];
        if (!span) return null;
        // A short bar has its name beside it, where there's room.
        const short = (span.to - span.from) / (end - start) < 0.25;
        return (
          <div key={job.id} className="relative h-14">
            <div
              className="absolute top-0 flex h-11 items-center border border-transparent pt-0.5 text-meta font-bold whitespace-nowrap text-white"
              style={{
                left: pct(span.from),
                width: `calc(${pct(start + span.to - span.from)})`,
                background: job.color,
                printColorAdjust: 'exact',
              }}
            >
              <span className={short ? 'ml-[100%] pl-3 text-ink' : 'px-3'}>
                {job.company}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
