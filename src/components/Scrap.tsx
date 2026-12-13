// Little scrapbook bits used everywhere: washi tape, pushpins, paper clips,
// hand-drawn doodles, rubber stamps, torn paper edges and a Pinterest "Save" pill.
import type { CSSProperties, ReactNode } from 'react';

type TapeKind = 'pink' | 'mint' | 'yellow' | 'kraft' | 'blue' | 'grid';

export const Tape = ({
  kind = 'pink',
  className = '',
  rotate = -4,
  style,
}: {
  kind?: TapeKind;
  className?: string;
  rotate?: number;
  style?: CSSProperties;
}) => <span aria-hidden className={`tape tape-${kind} ${className}`} style={{ transform: `rotate(${rotate}deg)`, ...style }} />;

export const Pin = ({ color = '#D97B6C', className = '' }: { color?: string; className?: string }) => (
  <svg viewBox="0 0 32 40" className={`w-7 h-9 drop-shadow ${className}`} aria-hidden>
    <ellipse cx="17" cy="37" rx="5" ry="2" fill="#000" opacity="0.15" />
    <path d="M16 22 L17 37" stroke="#9a9a9a" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="16" cy="13" r="11" fill={color} />
    <circle cx="12.5" cy="9.5" r="3.5" fill="#fff" opacity="0.55" />
  </svg>
);

export const Clip = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 60" className={`w-5 h-12 ${className}`} aria-hidden>
    <path
      d="M8 56 V12 a6 6 0 0 1 12 0 V46 a4 4 0 0 1 -8 0 V18"
      fill="none"
      stroke="#9aa3ad"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

type DoodleKind = 'arrow' | 'star' | 'heart' | 'squiggle' | 'circle' | 'sparkle' | 'underline';

export const Doodle = ({ kind, className = '', color = '#D97B6C' }: { kind: DoodleKind; className?: string; color?: string }) => {
  const s = { fill: 'none', stroke: color, strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 100 100" className={`pointer-events-none ${className}`} aria-hidden>
      {kind === 'arrow' && (
        <>
          <path {...s} d="M8 20 C 30 10, 70 20, 80 70" />
          <path {...s} d="M66 60 L80 72 L88 55" />
        </>
      )}
      {kind === 'star' && <path {...s} d="M50 10 L60 40 L92 40 L66 58 L76 90 L50 70 L24 90 L34 58 L8 40 L40 40 Z" />}
      {kind === 'heart' && <path {...s} d="M50 85 C 10 60, 10 25, 32 22 C 44 20, 50 32, 50 38 C 50 32, 56 20, 68 22 C 90 25, 90 60, 50 85 Z" />}
      {kind === 'squiggle' && <path {...s} d="M5 50 Q 15 30, 25 50 T 45 50 T 65 50 T 85 50 T 98 45" />}
      {kind === 'circle' && <path {...s} d="M20 55 C 15 25, 70 10, 85 40 C 95 65, 60 90, 30 80 C 15 75, 12 60, 25 45" />}
      {kind === 'sparkle' && (
        <>
          <path {...s} d="M50 10 V40 M50 60 V90 M10 50 H40 M60 50 H90" />
          <path {...s} d="M28 28 L38 38 M62 62 L72 72 M72 28 L62 38 M38 62 L28 72" strokeWidth={1.6} />
        </>
      )}
      {kind === 'underline' && <path {...s} d="M4 60 C 30 50, 60 70, 96 52" />}
    </svg>
  );
};

export const Stamp = ({ children, className = '', color = 'text-terracotta border-terracotta' }: { children: ReactNode; className?: string; color?: string }) => (
  <span className={`stamp ${color} ${className}`} aria-hidden>
    {children}
  </span>
);

// Torn paper edge between scrapbook "pages". `fill` is the colour of the next page.
export const TornEdge = ({ fill = '#FDFBF7', flip = false, className = '' }: { fill?: string; flip?: boolean; className?: string }) => (
  <svg
    viewBox="0 0 1200 40"
    preserveAspectRatio="none"
    className={`block w-full h-5 sm:h-8 ${flip ? 'rotate-180' : ''} ${className}`}
    aria-hidden
  >
    <path
      fill={fill}
      d="M0 40 V18 L30 24 L58 12 L92 22 L120 10 L160 20 L190 8 L232 22 L270 14 L300 26 L338 10 L376 20 L410 6 L452 18 L490 12 L520 24 L560 8 L600 20 L640 10 L676 22 L712 12 L750 24 L790 8 L828 18 L860 10 L900 22 L940 12 L978 24 L1010 8 L1050 20 L1090 12 L1130 24 L1170 10 L1200 18 V40 Z"
    />
  </svg>
);

// Pinterest-style "Save" pill that appears when hovering a pin (mouse only).
export const SavePill = () => (
  <span className="save-pill" aria-hidden>
    Save
  </span>
);
