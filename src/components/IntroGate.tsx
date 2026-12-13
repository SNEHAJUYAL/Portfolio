import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { play, setSound } from '../lib/sound';
import { song } from '../lib/song';

// Funtech-style opening: pick sound ON / OFF, then the scrapbook opens.
// Shown once per browser session; Esc or either button dismisses it.
export const IntroGate = () => {
  const [open, setOpen] = useState(() => {
    try {
      return sessionStorage.getItem('sound') === null;
    } catch {
      return true;
    }
  });
  const [leaving, setLeaving] = useState(false);

  const choose = (on: boolean) => {
    setSound(on);
    play('win');
    // SOUND ON also starts Sneha's song softly (allowed: it's a direct click).
    if (on) song.play(0.45);
    setLeaving(true);
    setTimeout(() => setOpen(false), 700);
  };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && choose(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
      className={`fixed inset-0 z-[100] bg-paper flex flex-col items-center justify-center px-6 transition-all duration-700 ${
        leaving ? 'opacity-0 scale-105 pointer-events-none' : ''
      }`}
    >
      <div className="absolute inset-0 paper-grid opacity-60" aria-hidden />
      <p className="relative font-typewriter text-xs tracking-[0.3em] uppercase text-coffee/80 blur-in" style={{ animationDelay: '100ms' }}>
        Portfolio · 2026 — vol. 01
      </p>
      <h1 className="relative font-marker text-5xl sm:text-7xl text-coffee text-center mt-4 blur-in" style={{ animationDelay: '300ms' }}>
        Sneha's <span className="text-terracotta">Scrapbook</span>
      </h1>
      <p className="relative font-handwritten text-2xl text-coffee/85 mt-3 text-center blur-in" style={{ animationDelay: '550ms' }}>
        data, leadership & a few stories in between
      </p>

      <div className="relative flex items-center gap-8 mt-12 blur-in" style={{ animationDelay: '800ms' }}>
        <button
          onClick={() => choose(true)}
          className="group w-28 h-28 rounded-full bg-terracotta text-white flex flex-col items-center justify-center gap-1 shadow-lifted hover:scale-105"
        >
          <Volume2 className="w-7 h-7 group-hover:animate-sway" />
          <span className="font-pixel text-sm">SOUND ON</span>
        </button>
        <button
          onClick={() => choose(false)}
          className="w-28 h-28 rounded-full border-2 border-coffee/40 text-coffee flex flex-col items-center justify-center gap-1 hover:border-terracotta hover:text-terracotta"
        >
          <VolumeX className="w-7 h-7" />
          <span className="font-pixel text-sm">SOUND OFF</span>
        </button>
      </div>
      <p className="relative mt-8 font-sans text-xs text-coffee/80">Press Esc to skip</p>
    </div>
  );
};
