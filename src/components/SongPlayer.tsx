import { Heart, Pause, Play, RotateCcw, RotateCw } from 'lucide-react';
import { SONG, fmt, song, useSong } from '../lib/song';
import { Doodle, Tape } from './Scrap';

// Fixed pseudo-waveform (same shape every render) — bars fill as the song plays.
const BARS = Array.from({ length: 48 }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31)));

// The poster-style player card: cover, title, ±10 s, play, waveform, heart, scrubber.
export const SongPlayer = () => {
  const s = useSong();
  const progress = s.duration ? s.time / s.duration : 0;

  return (
    <div className="relative bg-paper-light rounded-md shadow-polaroid p-4 sm:p-5 paper-lines" style={{ transform: 'rotate(-0.6deg)' }}>
      <Tape kind="blue" className="-top-3 left-10" rotate={-5} />
      <Tape kind="pink" className="-top-3 right-10" rotate={6} />
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
        <div className="relative flex-none">
          <img
            src={SONG.cover}
            alt="Cover art: a girl with a backpack watching the sunrise over a city"
            width={120}
            height={120}
            loading="lazy"
            className={`w-28 h-28 sm:w-32 sm:h-32 rounded-md object-cover shadow-sticky ${s.playing ? 'song-spin-glow' : ''}`}
          />
          {s.playing && (
            <span className="absolute -top-3 -right-3 text-xl song-note" aria-hidden>
              ♪
            </span>
          )}
        </div>

        <div className="flex-1 w-full min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-sans font-bold text-lg sm:text-xl text-coffee truncate">{SONG.title}</h3>
              <p className="font-sans text-sm text-terracotta">{SONG.artist}</p>
            </div>
            <button
              onClick={song.like}
              aria-pressed={s.liked}
              aria-label={s.liked ? 'Unlike the song' : 'Like the song'}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-terracotta/10"
            >
              <Heart className={`w-5 h-5 ${s.liked ? 'fill-terracotta text-terracotta song-pop' : 'text-terracotta'}`} />
            </button>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 mt-3">
            <button onClick={() => song.skip(-10)} aria-label="Back 10 seconds" className="w-10 h-10 flex items-center justify-center rounded-full text-coffee hover:bg-coffee/10">
              <RotateCcw className="w-5 h-5" />
            </button>
            <button
              onClick={song.toggle}
              aria-label={s.playing ? 'Pause Beyond the Numbers' : 'Play Beyond the Numbers'}
              className="w-14 h-14 flex-none rounded-full bg-terracotta text-white flex items-center justify-center shadow-lifted hover:scale-105"
            >
              {s.playing ? <Pause className="w-6 h-6" fill="currentColor" /> : <Play className="w-6 h-6 ml-0.5" fill="currentColor" />}
            </button>
            <button onClick={() => song.skip(10)} aria-label="Forward 10 seconds" className="w-10 h-10 flex items-center justify-center rounded-full text-coffee hover:bg-coffee/10">
              <RotateCw className="w-5 h-5" />
            </button>

            <div className="flex-1 h-10 flex items-center gap-[2px] overflow-hidden" aria-hidden>
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-full ${s.playing ? 'song-bar' : ''}`}
                  style={{
                    height: `${h * 100}%`,
                    background: i / BARS.length <= progress ? '#A84B3A' : 'rgba(74,66,56,0.25)',
                    animationDelay: `${(i % 7) * 90}ms`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2">
            <span className="font-sans text-xs tabular-nums text-coffee/85 w-9">{fmt(s.time)}</span>
            <input
              type="range"
              min={0}
              max={Math.round(s.duration)}
              step={1}
              value={Math.round(s.time)}
              onChange={(e) => song.seek(Number(e.target.value))}
              aria-label="Song position"
              aria-valuetext={`${fmt(s.time)} of ${fmt(s.duration)}`}
              className="flex-1 accent-[#A84B3A] h-1.5"
            />
            <span className="font-sans text-xs tabular-nums text-coffee/85 w-9 text-right">{fmt(s.duration)}</span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center font-handwritten text-lg text-coffee/85">
        {SONG.tagline} <Doodle kind="heart" className="inline-block w-5 h-5 align-middle" />
      </p>
    </div>
  );
};

// Floating "now playing" chip, visible on every page once the song has started.
export const MiniPlayer = () => {
  const s = useSong();
  if (!s.started) return null;
  return (
    <div className="fixed right-3 sm:right-4 bottom-[76px] sm:bottom-20 z-50 flex items-center gap-2 bg-white/95 backdrop-blur rounded-full shadow-lifted pl-1 pr-3 py-1 menu-in">
      <img src={SONG.cover} alt="" width={36} height={36} className={`w-9 h-9 rounded-full object-cover ${s.playing ? 'song-spin' : ''}`} />
      <div className="hidden sm:block leading-tight">
        <p className="font-sans text-xs font-semibold text-coffee">{SONG.title}</p>
        <p className="font-sans text-[11px] text-coffee/85 tabular-nums">
          {fmt(s.time)} / {fmt(s.duration)}
        </p>
      </div>
      <button
        onClick={song.toggle}
        aria-label={s.playing ? 'Pause Beyond the Numbers' : 'Play Beyond the Numbers'}
        className="w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center"
      >
        {s.playing ? <Pause className="w-4 h-4" fill="currentColor" /> : <Play className="w-4 h-4 ml-0.5" fill="currentColor" />}
      </button>
    </div>
  );
};
