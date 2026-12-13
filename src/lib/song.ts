// One shared <audio> for "Beyond the Numbers" so the song keeps playing while
// visitors scroll or switch volumes. The MP3 is only fetched on first play.
import { useSyncExternalStore } from 'react';
import { track } from './analytics';

export const SONG = {
  title: 'Beyond the Numbers',
  artist: 'Sneha Juyal',
  src: '/audio/beyond-the-numbers.mp3',
  cover: '/images/song-cover.webp',
  tagline: 'A song about curiosity, courage, data, people and a future full of possibilities.',
};

interface State {
  playing: boolean;
  started: boolean;
  time: number;
  duration: number;
  liked: boolean;
}

const readLiked = () => {
  try {
    return localStorage.getItem('song-liked') === '1';
  } catch {
    return false;
  }
};

let state: State = { playing: false, started: false, time: 0, duration: 150, liked: readLiked() };
const listeners = new Set<() => void>();
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

let audio: HTMLAudioElement | null = null;
const getAudio = () => {
  if (audio) return audio;
  audio = new Audio();
  audio.preload = 'none';
  audio.src = SONG.src;
  audio.volume = 0.6;
  audio.addEventListener('play', () => set({ playing: true, started: true }));
  audio.addEventListener('pause', () => set({ playing: false }));
  audio.addEventListener('ended', () => set({ playing: false, time: 0 }));
  audio.addEventListener('timeupdate', () => set({ time: audio!.currentTime }));
  audio.addEventListener('loadedmetadata', () => set({ duration: audio!.duration || state.duration }));
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: SONG.title,
      artist: SONG.artist,
      album: 'Sneha’s Scrapbook',
      artwork: [{ src: SONG.cover, sizes: '600x600', type: 'image/webp' }],
    });
    navigator.mediaSession.setActionHandler('play', () => song.play());
    navigator.mediaSession.setActionHandler('pause', () => song.pause());
    navigator.mediaSession.setActionHandler('seekbackward', () => song.skip(-10));
    navigator.mediaSession.setActionHandler('seekforward', () => song.skip(10));
  }
  return audio;
};

export const song = {
  play: async (volume?: number) => {
    const a = getAudio();
    if (volume !== undefined) a.volume = volume;
    if (!state.started) track('song_play', { song: SONG.title });
    try {
      await a.play();
    } catch {
      set({ playing: false }); // autoplay blocked or file unavailable — stay paused
    }
  },
  pause: () => audio?.pause(),
  toggle: () => (state.playing ? song.pause() : song.play()),
  seek: (t: number) => {
    const a = getAudio();
    a.currentTime = Math.max(0, Math.min(t, state.duration));
    set({ time: a.currentTime });
  },
  skip: (dt: number) => song.seek((audio?.currentTime ?? 0) + dt),
  like: () => {
    const liked = !state.liked;
    set({ liked });
    if (liked) track('song_like', { song: SONG.title });
    try {
      localStorage.setItem('song-liked', liked ? '1' : '0');
    } catch {
      /* storage blocked */
    }
  },
};

export const useSong = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state
  );

export const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
