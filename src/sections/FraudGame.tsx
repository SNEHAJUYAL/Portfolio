import { useCallback, useEffect, useRef, useState } from 'react';
import { SectionHeader } from '../components/Reveal';
import { play } from '../lib/sound';
import { track } from '../lib/analytics';

// "Catch the Fraud" — a 20-second arcade game that teaches precision & recall,
// the same metrics from the Credit Card Fraud Detection project.
// Pixel styling nods to yutaabe.com; the bouncy mascots to Funtech's CI page.

const ROUND_S = 20;
const SPAWN_MS = 420;
const FRAUD_RATE = 0.25;
const MY_MODEL = { precision: 99.97, recall: 100 };

interface Coin {
  id: number;
  x: number;
  fraud: boolean;
  dur: number;
  hit?: boolean;
}

type Phase = 'idle' | 'play' | 'done';

const readBest = () => {
  try {
    return Number(localStorage.getItem('fraud-best') || 0);
  } catch {
    return 0;
  }
};

const Blob = ({ color, mood, className = '' }: { color: string; mood: 'happy' | 'sneaky'; className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden>
    <path d="M50 8 C78 8 94 30 92 56 C90 82 72 94 50 94 C26 94 8 80 8 54 C8 28 24 8 50 8Z" fill={color} />
    <ellipse cx="36" cy="46" rx="9" ry={mood === 'sneaky' ? 4 : 11} fill="white" />
    <ellipse cx="64" cy="46" rx="9" ry={mood === 'sneaky' ? 4 : 11} fill="white" />
    <circle cx={mood === 'sneaky' ? 40 : 38} cy="47" r="4.5" fill="#2b2520" />
    <circle cx={mood === 'sneaky' ? 68 : 66} cy="47" r="4.5" fill="#2b2520" />
    {mood === 'happy' ? (
      <path d="M36 66 Q50 80 64 66" stroke="#2b2520" strokeWidth="5" fill="none" strokeLinecap="round" />
    ) : (
      <path d="M38 70 Q50 62 62 70" stroke="#2b2520" strokeWidth="5" fill="none" strokeLinecap="round" />
    )}
    <ellipse cx="30" cy="22" rx="8" ry="5" fill="white" opacity="0.35" />
  </svg>
);

export const FraudGame = () => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [coins, setCoins] = useState<Coin[]>([]);
  const [time, setTime] = useState(ROUND_S);
  const [stats, setStats] = useState({ tp: 0, fp: 0, fn: 0 });
  const [best, setBest] = useState(readBest);
  const nextId = useRef(0);

  const start = () => {
    track('game_open', { game: 'catch-the-fraud' });
    play('win');
    setBest((b) => Math.max(b, stats.tp * 10 - stats.fp * 5));
    setCoins([]);
    setStats({ tp: 0, fp: 0, fn: 0 });
    setTime(ROUND_S);
    setPhase('play');
  };

  // The round ends when the clock hits zero — derived, not stored.
  const roundOver = phase === 'play' && time <= 0;
  const view: Phase = roundOver ? 'done' : phase;

  // Spawner + countdown while playing.
  useEffect(() => {
    if (view !== 'play') return;
    const spawn = setInterval(() => {
      setCoins((cs) => [
        ...cs,
        { id: nextId.current++, x: 6 + Math.random() * 82, fraud: Math.random() < FRAUD_RATE, dur: 2.6 + Math.random() * 1.6 },
      ]);
    }, SPAWN_MS);
    const clock = setInterval(() => setTime((t) => t - 1), 1000);
    return () => {
      clearInterval(spawn);
      clearInterval(clock);
    };
  }, [view]);

  const score = stats.tp * 10 - stats.fp * 5;

  // Persist a new best when a round ends (writes to storage only; no state updates here).
  useEffect(() => {
    if (!roundOver) return;
    play('win');
    if (score > best) {
      try {
        localStorage.setItem('fraud-best', String(score));
      } catch {
        /* storage blocked */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundOver]);
  const shownBest = roundOver ? Math.max(best, score) : best;

  const hit = useCallback((c: Coin) => {
    if (c.hit) return;
    play(c.fraud ? 'good' : 'bad');
    setStats((s) => (c.fraud ? { ...s, tp: s.tp + 1 } : { ...s, fp: s.fp + 1 }));
    setCoins((cs) => cs.map((x) => (x.id === c.id ? { ...x, hit: true } : x)));
    setTimeout(() => setCoins((cs) => cs.filter((x) => x.id !== c.id)), 250);
  }, []);

  const escaped = useCallback((c: Coin) => {
    if (c.hit) return;
    if (c.fraud) setStats((s) => ({ ...s, fn: s.fn + 1 }));
    setCoins((cs) => cs.filter((x) => x.id !== c.id));
  }, []);

  const precision = stats.tp + stats.fp ? Math.round((stats.tp / (stats.tp + stats.fp)) * 100) : 0;
  const recall = stats.tp + stats.fn ? Math.round((stats.tp / (stats.tp + stats.fn)) * 100) : 0;

  return (
    <section id="play" className="section-container !min-h-0 relative overflow-hidden">
      <SectionHeader
        eyebrow="Coffee break · mini-game"
        eyebrowClass="bg-coffee text-cream"
        title="Catch the Fraud"
        intro="Click the red fraud transactions, leave the honest green ones alone. In 20 seconds you'll understand precision and recall better than any slide could explain."
      />

      <div className="relative max-w-3xl mx-auto">
        <Blob color="#D97B6C" mood="sneaky" className="hidden sm:block absolute -left-20 bottom-10 w-24 mascot-bounce" />
        <Blob color="#8FB8A8" mood="happy" className="hidden sm:block absolute -right-20 top-16 w-24 mascot-bounce" />

        {/* Cabinet */}
        <div className="pixel-window bg-coffee p-3 sm:p-4 shadow-lifted">
          <div className="flex items-center justify-between font-pixel text-xs sm:text-sm text-cream px-1 pb-3">
            <span>SCORE {String(Math.max(0, score)).padStart(3, '0')}</span>
            <span className={time <= 5 && view === 'play' ? 'text-terracotta animate-pulse' : ''}>TIME {String(time).padStart(2, '0')}</span>
            <span>BEST {String(shownBest).padStart(3, '0')}</span>
          </div>

          <div className="relative h-[min(420px,64vh)] min-h-[320px] bg-[#1f1b17] rounded-sm overflow-hidden scanlines select-none">
            {view === 'play' &&
              coins.map((c) => (
                <button
                  key={c.id}
                  onPointerDown={() => hit(c)}
                  onAnimationEnd={() => escaped(c)}
                  className={`coin absolute bottom-0 w-12 h-12 sm:w-14 sm:h-14 font-pixel text-lg flex items-center justify-center ${
                    c.fraud ? 'bg-terracotta text-white' : 'bg-sage text-coffee'
                  } ${c.hit ? 'coin-hit' : ''}`}
                  style={{ left: `${c.x}%`, animationDuration: `${c.dur}s` }}
                  aria-label={c.fraud ? 'Fraud transaction' : 'Honest transaction'}
                >
                  {c.fraud ? '!' : '₹'}
                </button>
              ))}

            {view !== 'play' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 text-cream">
                {view === 'idle' ? (
                  <>
                    <p className="font-pixel text-2xl sm:text-3xl text-terracotta">CATCH THE FRAUD</p>
                    <div className="mt-6 flex items-center gap-6 font-pixel text-xs">
                      <span className="flex items-center gap-2">
                        <span className="w-8 h-8 bg-terracotta text-white flex items-center justify-center">!</span> CLICK = +10
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="w-8 h-8 bg-sage text-coffee flex items-center justify-center">₹</span> CLICK = −5
                      </span>
                    </div>
                    <p className="mt-4 font-sans text-sm text-cream/80 max-w-sm">Missed frauds hurt your recall. Wrong clicks hurt your precision.</p>
                  </>
                ) : (
                  <>
                    <p className="font-pixel text-2xl text-terracotta">ROUND OVER</p>
                    <div className="grid grid-cols-2 gap-x-10 gap-y-1 mt-5 font-pixel text-sm">
                      <span className="text-cream/75 text-left">YOU</span>
                      <span className="text-cream/75 text-left">MY MODEL</span>
                      <span className="text-left">PRECISION {precision}%</span>
                      <span className="text-left text-sage-ink">PRECISION {MY_MODEL.precision}%</span>
                      <span className="text-left">RECALL {recall}%</span>
                      <span className="text-left text-sage-ink">RECALL {MY_MODEL.recall}%</span>
                    </div>
                    <p className="mt-5 font-sans text-sm text-cream/80 max-w-md">
                      Caught {stats.tp} frauds, missed {stats.fn}, and flagged {stats.fp} honest customers.{' '}
                      {precision >= MY_MODEL.precision && recall >= MY_MODEL.recall
                        ? 'You matched my model. Want a job? 😄'
                        : 'Now imagine doing that for 568,630 transactions — that’s why I trained a model.'}
                    </p>
                  </>
                )}
                <button onClick={start} className="mt-7 px-6 py-3 bg-terracotta text-white font-pixel text-sm hover:scale-105 pixel-btn">
                  {view === 'idle' ? '▶ PRESS START' : '↻ PLAY AGAIN'}
                </button>
              </div>
            )}
          </div>
        </div>
        <p className="text-center mt-4 font-handwritten text-xl text-coffee/85">Based on project 01 — Credit Card Fraud Risk Analytics ↑</p>
      </div>
    </section>
  );
};
