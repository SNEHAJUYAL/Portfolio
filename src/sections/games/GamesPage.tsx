import { useState } from 'react';
import { Tape } from '../../components/Scrap';
import { play } from '../../lib/sound';
import { track } from '../../lib/analytics';
import { DataCrush } from './DataCrush';
import { Game2048 } from './Game2048';
import { MemoryMatch } from './MemoryMatch';
import { KeyboardSprint } from './KeyboardSprint';

// Vol. 3 — the arcade. Deliberately wordless: a taped "GAME 🎮" label and emoji tabs.
const games = [
  { id: 'crush', icon: '🍬', label: 'Data Crush (match 3)' },
  { id: '2048', icon: '🧩', label: '2048' },
  { id: 'memory', icon: '🃏', label: 'Memory match' },
  { id: 'typing', icon: '⌨️', label: 'Keyboard sprint' },
] as const;

type GameId = (typeof games)[number]['id'];

export const GamesPage = () => {
  const [game, setGame] = useState<GameId>('crush');

  return (
    <section id="arcade" className="min-h-screen px-4 sm:px-6 pt-28 pb-28">
      <div className="max-w-3xl mx-auto">
        <div className="relative flex justify-center mb-10">
          <div className="relative bg-sticky-yellow px-10 py-4 shadow-sticky" style={{ transform: 'rotate(-2deg)' }}>
            <Tape kind="pink" className="-top-3 left-1/2 -translate-x-1/2 !w-24" rotate={3} />
            <h1 className="font-marker text-4xl sm:text-5xl text-coffee tracking-wide">GAME 🎮</h1>
          </div>
        </div>

        <div role="tablist" aria-label="Games" className="flex justify-center gap-3 mb-6">
          {games.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={game === g.id}
              aria-label={g.label}
              title={g.label}
              onClick={() => {
                play('pop');
                track('game_open', { game: g.id });
                setGame(g.id);
              }}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl text-2xl sm:text-3xl flex items-center justify-center shadow-sticky transition-transform ${
                game === g.id ? 'bg-coffee scale-110 -rotate-3' : 'bg-white hover:-translate-y-1'
              }`}
            >
              <span aria-hidden>{g.icon}</span>
            </button>
          ))}
        </div>

        <div className="pixel-window bg-coffee p-3 sm:p-5 shadow-lifted scanlines relative">
          {game === 'crush' && <DataCrush />}
          {game === '2048' && <Game2048 active />}
          {game === 'memory' && <MemoryMatch />}
          {game === 'typing' && <KeyboardSprint />}
        </div>
      </div>
    </section>
  );
};
