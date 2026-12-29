import { Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Track } from '@/data/projects';

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

/** One track. Nothing is downloaded until it's played. */
function Player({ file, title, where, seconds }: Track) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const Icon = playing ? Pause : Play;

  const toggle = () => {
    if (!audio.current) return;
    if (!audio.current.paused) return audio.current.pause();
    // Refused or failed: the button still says Play.
    audio.current.play().catch(() => {});
  };

  return (
    <li className="flex items-center gap-4">
      {/* biome-ignore lint/a11y/useMediaCaption: music, without words */}
      <audio
        ref={audio}
        src={`/audio/${file}.m4a`}
        preload="none"
        onPlay={(e) => {
          setPlaying(true);
          // One at a time.
          for (const other of document.querySelectorAll('audio'))
            if (other !== e.currentTarget) other.pause();
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} ${title}`}
        className="btn no-print size-12 shrink-0 cursor-pointer p-0"
      >
        <Icon aria-hidden="true" className="size-5" />
      </button>
      <div className="min-w-0 grow">
        <p className="font-bold">{title}</p>
        <p className="meta">{where}</p>
        <div className="no-print flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={seconds}
            step={1}
            value={at}
            aria-label={`Position in ${title}`}
            aria-valuetext={`${clock(at)} of ${clock(seconds)}`}
            onChange={(e) => {
              const to = Number(e.target.value);
              setAt(to);
              if (audio.current) audio.current.currentTime = to;
            }}
            className="h-6 min-w-0 grow cursor-pointer accent-link"
          />
          <span
            aria-hidden="true"
            className="meta whitespace-nowrap tabular-nums"
          >
            {clock(at)} / {clock(seconds)}
          </span>
        </div>
      </div>
    </li>
  );
}

/** Tracks to listen to. They never start by themselves. */
export function Music({ tracks }: { tracks: Track[] }) {
  return (
    <ul aria-label="Music" className="space-y-6 bg-inset p-5">
      {tracks.map((track) => (
        <Player key={track.file} {...track} />
      ))}
    </ul>
  );
}
