import { useEffect, useState } from 'react';
import { play } from '../../lib/sound';
import { IconButton, Overlay, Stat } from './shared';
import { readBest, saveBest } from './storage';

// Flip two cards; keep pairs. Fewest moves wins.
const ICONS = ['📊', '🐍', '🗄️', '📈', '🧠', '⚡', '🔍', '☁️'];

const deal = () =>
  [...ICONS, ...ICONS]
    .map((icon, k) => ({ id: k, icon, r: Math.random() }))
    .sort((a, b) => a.r - b.r)
    .map(({ id, icon }) => ({ id, icon }));

export const MemoryMatch = () => {
  const [cards, setCards] = useState(deal);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);
  const [best, setBest] = useState(() => readBest('memory-best', 0));
  const won = done.size === ICONS.length;

  useEffect(() => {
    if (!running || won) return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running, won]);

  const flip = (i: number) => {
    if (open.length === 2 || open.includes(i) || done.has(cards[i].icon)) return;
    setRunning(true);
    play('tick');
    const next = [...open, i];
    setOpen(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (cards[a].icon === cards[b].icon) {
        play('good');
        const finalMoves = moves + 1;
        if (done.size + 1 === ICONS.length && (best === 0 || finalMoves < best)) {
          setBest(finalMoves);
          saveBest('memory-best', finalMoves);
        }
        setTimeout(() => {
          setDone((d) => new Set(d).add(cards[a].icon));
          setOpen([]);
        }, 350);
      } else setTimeout(() => setOpen([]), 750);
    }
  };

  const restart = () => {
    setCards(deal());
    setOpen([]);
    setDone(new Set());
    setMoves(0);
    setSecs(0);
    setRunning(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-2">
          <Stat icon="👆" value={moves} label="Moves" />
          <Stat icon="⏱️" value={`${secs}s`} label="Time" />
          <Stat icon="🏆" value={best || '—'} label="Best (fewest moves)" />
        </div>
        <IconButton onClick={restart} label="New game">↻</IconButton>
      </div>
      <div className="relative mx-auto w-full max-w-[420px]">
        <div className="grid grid-cols-4 gap-2 sm:gap-3 p-2 rounded-md bg-[#2b2520]">
          {cards.map((c, i) => {
            const up = open.includes(i) || done.has(c.icon);
            return (
              <button key={c.id} onClick={() => flip(i)} className={`memory-card aspect-square ${up ? 'memory-up' : ''} ${done.has(c.icon) ? 'memory-done' : ''}`} aria-label={up ? c.icon : 'Hidden card'}>
                <span className="memory-face memory-back" aria-hidden>
                  ✦
                </span>
                <span className="memory-face memory-front text-2xl sm:text-3xl" aria-hidden>
                  {c.icon}
                </span>
              </button>
            );
          })}
        </div>
        <Overlay show={won} icon="🃏" lines={[`👆 ${moves}`, `⏱️ ${secs}s`]} onReplay={restart} />
      </div>
    </div>
  );
};
