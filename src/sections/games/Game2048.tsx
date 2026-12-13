import { useCallback, useEffect, useRef, useState } from 'react';
import { play } from '../../lib/sound';
import { IconButton, Overlay, Stat } from './shared';
import { useTouchLock } from './useTouchLock';
import { readBest, saveBest } from './storage';

// Classic 2048: slide with arrow keys / WASD or swipe; equal tiles merge.
type Board = number[];
type Dir = 'left' | 'right' | 'up' | 'down';

const N = 4;
const COLORS: Record<number, [string, string]> = {
  2: ['#f7efe2', '#4A4238'],
  4: ['#f1e2c8', '#4A4238'],
  8: ['#f4b58f', '#fff'],
  16: ['#ef9a72', '#fff'],
  32: ['#e47f5f', '#fff'],
  64: ['#d9604a', '#fff'],
  128: ['#8fb8a8', '#fff'],
  256: ['#6ea592', '#fff'],
  512: ['#4f8f7b', '#fff'],
  1024: ['#2f7db0', '#fff'],
  2048: ['#e8b84a', '#fff'],
};

const addTile = (b: Board): Board => {
  const empty = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  if (!empty.length) return b;
  const n = b.slice();
  n[empty[Math.floor(Math.random() * empty.length)]] = Math.random() < 0.9 ? 2 : 4;
  return n;
};

const start = () => addTile(addTile(Array(N * N).fill(0)));

const slideRow = (row: number[]) => {
  const vals = row.filter(Boolean);
  const out: number[] = [];
  let gained = 0;
  for (let i = 0; i < vals.length; i++) {
    if (vals[i] === vals[i + 1]) {
      out.push(vals[i] * 2);
      gained += vals[i] * 2;
      i++;
    } else out.push(vals[i]);
  }
  while (out.length < N) out.push(0);
  return { out, gained };
};

const move = (b: Board, dir: Dir) => {
  const n = Array(N * N).fill(0);
  let gained = 0;
  for (let k = 0; k < N; k++) {
    const idx = Array.from({ length: N }, (_, j) => {
      if (dir === 'left') return k * N + j;
      if (dir === 'right') return k * N + (N - 1 - j);
      if (dir === 'up') return j * N + k;
      return (N - 1 - j) * N + k;
    });
    const { out, gained: g } = slideRow(idx.map((i) => b[i]));
    gained += g;
    idx.forEach((i, j) => (n[i] = out[j]));
  }
  const changed = n.some((v, i) => v !== b[i]);
  return { board: n, gained, changed };
};

const canMove = (b: Board) => (['left', 'right', 'up', 'down'] as Dir[]).some((d) => move(b, d).changed);

export const Game2048 = ({ active }: { active: boolean }) => {
  const [board, setBoard] = useState<Board>(start);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => readBest('2048-best'));
  const [won, setWon] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const { ref: boardRef, lock: lockBoard, className: lockClass } = useTouchLock<HTMLDivElement>();
  const over = !canMove(board);

  const go = useCallback(
    (dir: Dir) => {
      setBoard((b) => {
        const { board: n, gained, changed } = move(b, dir);
        if (!changed) return b;
        if (gained) {
          play(gained >= 128 ? 'win' : 'pop');
          setScore((s) => {
            const ns = s + gained;
            setBest((bs) => {
              if (ns > bs) saveBest('2048-best', ns);
              return Math.max(bs, ns);
            });
            return ns;
          });
        } else play('tick');
        const next = addTile(n);
        if (next.includes(2048)) setWon(true);
        return next;
      });
    },
    []
  );

  useEffect(() => {
    if (!active) return;
    const keys: Record<string, Dir> = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down' };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') return;
      const dir = keys[e.key];
      if (dir) {
        e.preventDefault();
        go(dir);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, go]);

  const restart = () => {
    setBoard(start());
    setScore(0);
    setWon(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-2">
          <Stat icon="⭐" value={score} label="Score" />
          <Stat icon="🏆" value={best} label="Best" />
          <Stat icon="⌨️" value="← ↑ → ↓" label="Arrow keys or swipe" />
        </div>
        <IconButton onClick={restart} label="New game">↻</IconButton>
      </div>
      <div className="relative mx-auto w-full max-w-[400px]">
        <div
          ref={boardRef}
          onPointerDownCapture={lockBoard}
          className={`grid grid-cols-4 gap-2 p-2 rounded-md bg-[#2b2520] select-none transition-shadow ${lockClass}`}
          onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
          onTouchEnd={(e) => {
            const t = touch.current;
            touch.current = null;
            if (!t) return;
            const dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
            go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
          }}
          role="group"
          aria-label="2048 board"
        >
          {board.map((v, i) => {
            const [bg, fg] = COLORS[v] ?? ['#2f2a24', '#fff'];
            return (
              <div
                key={i}
                className={`aspect-square rounded-md flex items-center justify-center font-pixel ${v ? 'tile-2048' : ''}`}
                style={{ background: v ? bg : 'rgba(253,251,247,0.08)', color: fg, fontSize: v >= 1024 ? '1.1rem' : v >= 128 ? '1.4rem' : '1.7rem' }}
              >
                {v || ''}
              </div>
            );
          })}
        </div>
        <Overlay show={over || won} icon={won ? '🏆' : '🧩'} lines={[`⭐ ${score}`, `🏆 ${Math.max(best, score)}`]} onReplay={restart} />
      </div>
    </div>
  );
};
