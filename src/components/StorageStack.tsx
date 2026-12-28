/** KidneyOS's storage stack, top to bottom, and which layers were mine. */
const LAYERS = [
  {
    name: 'Filesystem',
    detail: 'Reads and writes files',
    mine: false,
    below: 'asks for a numbered block',
  },
  {
    name: 'Block layer',
    detail: 'One interface for every device and partition',
    mine: true,
    below: 'asks for a sector, then sleeps',
  },
  {
    name: 'ATA driver',
    detail: 'Talks to the disk controller',
    mine: true,
    below: 'the disk interrupts, and the thread wakes',
  },
  { name: 'Disk', detail: '', mine: false, below: '' },
];

export function StorageStack() {
  return (
    <figure className="bg-inset p-5 md:p-10">
      <ol className="mx-auto max-w-xl">
        {LAYERS.map(({ name, detail, mine, below }) => (
          <li key={name}>
            <div
              className={
                mine
                  ? 'border-3 border-ink bg-page px-5 py-4'
                  : 'border border-control px-5 py-4'
              }
            >
              <p className="flex flex-wrap items-baseline justify-between gap-x-4 font-bold">
                {name}
                {mine && <span className="meta">I wrote this</span>}
              </p>
              {detail && <p className="meta">{detail}</p>}
            </div>
            {below && (
              <p className="meta flex items-center gap-3 py-2 pl-5">
                <span aria-hidden="true" className="h-8 w-0.5 bg-control" />
                {below}
              </p>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="meta mx-auto mt-6 max-w-xl">
        How a file read reaches the disk. The thread that asked sleeps until the
        interrupt, so other threads keep running.
      </figcaption>
    </figure>
  );
}
