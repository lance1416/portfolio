import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Track } from '@/data/projects';

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

type PlayerProps = Track & {
  playing: boolean;
  onPlay: () => void;
  onPause: () => void;
};

/**
 * One track. Nothing is downloaded until it's played, and then all of it is:
 * the host doesn't serve files in parts, which Chrome needs to move through one.
 */
function Player({
  file,
  title,
  where,
  seconds,
  playing,
  onPlay,
  onPause,
}: PlayerProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const url = useRef('');
  const pause = useRef(onPause);
  const [at, setAt] = useState(0);
  const Icon = playing ? Pause : Play;

  useEffect(() => {
    pause.current = onPause;
  });

  useEffect(() => {
    const player = audio.current;
    if (!player || !playing) return;
    const stopped = new AbortController();
    const start = async () => {
      if (!url.current) {
        // While it's still the visitor's click, or Safari may refuse to play.
        player.load();
        const response = await fetch(`/audio/${file}.m4a`, {
          signal: stopped.signal,
        });
        if (!response.ok) throw new Error(`${file}: ${response.status}`);
        const blob = await response.blob();
        if (stopped.signal.aborted) return;
        url.current = URL.createObjectURL(blob);
        player.src = url.current;
      }
      await player.play();
    };
    start().catch(() => {
      // Refused or failed: the button says Play again.
      if (!stopped.signal.aborted) pause.current();
    });
    return () => {
      stopped.abort();
      player.pause();
    };
  }, [playing, file]);

  useEffect(
    () => () => {
      URL.revokeObjectURL(url.current);
      url.current = '';
    },
    [],
  );

  return (
    <li className="flex items-center gap-4">
      {/* biome-ignore lint/a11y/useMediaCaption: music, without words */}
      <audio
        ref={audio}
        onLoadedMetadata={(e) => {
          e.currentTarget.currentTime = at;
        }}
        // The keyboard's media keys can play and pause it too.
        onPlay={onPlay}
        onPause={(e) => {
          if (e.currentTarget.paused) onPause();
        }}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
      />
      <button
        type="button"
        onClick={playing ? onPause : onPlay}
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
              if (audio.current && url.current) audio.current.currentTime = to;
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

/** Tracks to listen to, one at a time. They never start by themselves. */
export function Music({ tracks }: { tracks: Track[] }) {
  const [current, setCurrent] = useState<string>();
  return (
    <ul aria-label="Music" className="space-y-6 bg-inset p-5">
      {tracks.map((track) => (
        <Player
          key={track.file}
          {...track}
          playing={track.file === current}
          onPlay={() => setCurrent(track.file)}
          onPause={() =>
            setCurrent((now) => (now === track.file ? undefined : now))
          }
        />
      ))}
    </ul>
  );
}
