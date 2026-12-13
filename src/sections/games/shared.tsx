import type { ReactNode } from 'react';

// Small icon-led stat pill used in every game's header (numbers only, no prose).
export const Stat = ({ icon, value, label }: { icon: string; value: ReactNode; label: string }) => (
  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream/10 font-pixel text-xs sm:text-sm text-cream" title={label} aria-label={`${label}: ${value}`}>
    <span aria-hidden>{icon}</span>
    {value}
  </span>
);

export const IconButton = ({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) => (
  <button
    onClick={onClick}
    aria-label={label}
    title={label}
    className="w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center text-lg hover:scale-105 pixel-btn"
  >
    {children}
  </button>
);

// End-of-round overlay: score, best and a replay button.
export const Overlay = ({ show, icon, lines, onReplay }: { show: boolean; icon: string; lines: ReactNode[]; onReplay: () => void }) =>
  show ? (
    <div className="absolute inset-0 z-20 bg-[#1f1b17]/88 backdrop-blur-sm flex flex-col items-center justify-center gap-3 text-cream menu-in rounded-md">
      <span className="text-5xl" aria-hidden>
        {icon}
      </span>
      {lines.map((l, i) => (
        <p key={i} className="font-pixel text-sm sm:text-base">
          {l}
        </p>
      ))}
      <button onClick={onReplay} className="mt-2 px-6 py-3 bg-terracotta text-white font-pixel text-sm pixel-btn hover:scale-105" aria-label="Play again">
        ↻
      </button>
    </div>
  ) : null;
