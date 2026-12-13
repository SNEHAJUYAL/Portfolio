import { useCallback, useEffect, useRef, useState } from 'react';
import { play } from '../../lib/sound';
import { IconButton, Overlay, Stat } from './shared';
import { useTouchLock } from './useTouchLock';
import { readBest, saveBest } from './storage';

// Match-3 in the Candy Crush mould: swap neighbours to line up 3+ of a kind.
const SIZE = 8;
const MOVES = 25;
const TILES = [
  { icon: '📊', bg: 'linear-gradient(145deg,#f6a99b,#d9705f)' },
  { icon: '📈', bg: 'linear-gradient(145deg,#a8d8c4,#5fa98c)' },
  { icon: '💡', bg: 'linear-gradient(145deg,#ffe28a,#e9b52f)' },
  { icon: '🔍', bg: 'linear-gradient(145deg,#a9cdf2,#4f8fcf)' },
  { icon: '🧠', bg: 'linear-gradient(145deg,#e3c2f0,#a874c4)' },
  { icon: '⚡', bg: 'linear-gradient(145deg,#ffc9a3,#ef8b46)' },
];

interface Cell {
  id: number;
  t: number;
}

let uid = 0;
const rand = () => Math.floor(Math.random() * TILES.length);

const findMatches = (g: Cell[]) => {
  const hit = new Set<number>();
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const i = r * SIZE + c;
      const t = g[i].t;
      if (t < 0) continue;
      if (c <= SIZE - 3 && g[i + 1].t === t && g[i + 2].t === t) {
        let k = c;
        while (k < SIZE && g[r * SIZE + k].t === t) hit.add(r * SIZE + k++);
      }
      if (r <= SIZE - 3 && g[i + SIZE].t === t && g[i + 2 * SIZE].t === t) {
        let k = r;
        while (k < SIZE && g[k * SIZE + c].t === t) hit.add(k++ * SIZE + c);
      }
    }
  }
  return hit;
};

const freshBoard = (): Cell[] => {
  let g: Cell[];
  do {
    g = Array.from({ length: SIZE * SIZE }, () => ({ id: uid++, t: rand() }));
  } while (findMatches(g).size > 0 || !hasMove(g));
  return g;
};

const swapped = (g: Cell[], a: number, b: number) => {
  const n = g.slice();
  [n[a], n[b]] = [n[b], n[a]];
  return n;
};

function hasMove(g: Cell[]) {
  for (let i = 0; i < g.length; i++) {
    const r = Math.floor(i / SIZE), c = i % SIZE;
    if (c < SIZE - 1 && findMatches(swapped(g, i, i + 1)).size) return true;
    if (r < SIZE - 1 && findMatches(swapped(g, i, i + SIZE)).size) return true;
  }
  return false;
}

const gravity = (g: Cell[]) => {
  const n = g.slice();
  for (let c = 0; c < SIZE; c++) {
    const col: Cell[] = [];
    for (let r = SIZE - 1; r >= 0; r--) if (n[r * SIZE + c].t >= 0) col.push(n[r * SIZE + c]);
    for (let r = SIZE - 1, k = 0; r >= 0; r--, k++) n[r * SIZE + c] = col[k] ?? { id: uid++, t: rand() };
  }
  return n;
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const DataCrush = () => {
  const [grid, setGrid] = useState<Cell[]>(freshBoard);
  const [sel, setSel] = useState<number | null>(null);
  const [popping, setPopping] = useState<Set<number>>(new Set());
  const [shake, setShake] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(MOVES);
  const [combo, setCombo] = useState(0);
  const [best, setBest] = useState(() => readBest('crush-best'));
  const busy = useRef(false);
  const [settling, setSettling] = useState(false);
  const drag = useRef<{ i: number; x: number; y: number } | null>(null);
  const { ref: boardRef, lock: lockBoard, className: lockClass } = useTouchLock<HTMLDivElement>();

  const over = moves <= 0 && !settling;

  useEffect(() => {
    if (moves <= 0 && score > best) {
      setBest(score);
      saveBest('crush-best', score);
    }
  }, [moves, score, best]);

  const resolve = useCallback(async (start: Cell[]) => {
    let g = start;
    let chain = 0;
    for (;;) {
      const hit = findMatches(g);
      if (!hit.size) break;
      chain++;
      setCombo(chain);
      play(chain > 1 ? 'win' : 'good');
      setPopping(hit);
      await wait(220);
      setScore((s) => s + hit.size * 10 * chain);
      g = g.map((cell, i) => (hit.has(i) ? { ...cell, t: -1 } : cell));
      setPopping(new Set());
      g = gravity(g);
      setGrid(g);
      await wait(260);
    }
    if (!hasMove(g)) {
      g = freshBoard();
      setGrid(g);
    }
    setCombo(0);
  }, []);

  const trySwap = useCallback(
    async (a: number, b: number) => {
      if (busy.current || moves <= 0) return;
      const ra = Math.floor(a / SIZE), ca = a % SIZE, rb = Math.floor(b / SIZE), cb = b % SIZE;
      if (Math.abs(ra - rb) + Math.abs(ca - cb) !== 1) return;
      busy.current = true;
      setSettling(true);
      setSel(null);
      const next = swapped(grid, a, b);
      setGrid(next);
      await wait(180);
      if (!findMatches(next).size) {
        play('bad');
        setShake([a, b]);
        setGrid(grid);
        await wait(250);
        setShake([]);
      } else {
        setMoves((m) => m - 1);
        await resolve(next);
      }
      busy.current = false;
      setSettling(false);
    },
    [grid, moves, resolve]
  );

  const tap = (i: number) => {
    if (busy.current) return;
    if (sel === null) {
      setSel(i);
      play('tick');
    } else if (sel === i) setSel(null);
    else {
      const adjacent = Math.abs(Math.floor(sel / SIZE) - Math.floor(i / SIZE)) + Math.abs((sel % SIZE) - (i % SIZE)) === 1;
      if (adjacent) trySwap(sel, i);
      else setSel(i);
    }
  };

  const onDown = (i: number, e: React.PointerEvent) => {
    drag.current = { i, x: e.clientX, y: e.clientY };
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return tap(d.i);
    const r = Math.floor(d.i / SIZE), c = d.i % SIZE;
    let to = -1;
    if (Math.abs(dx) > Math.abs(dy)) to = dx > 0 && c < SIZE - 1 ? d.i + 1 : dx < 0 && c > 0 ? d.i - 1 : -1;
    else to = dy > 0 && r < SIZE - 1 ? d.i + SIZE : dy < 0 && r > 0 ? d.i - SIZE : -1;
    if (to >= 0) trySwap(d.i, to);
  };

  const restart = () => {
    setGrid(freshBoard());
    setScore(0);
    setMoves(MOVES);
    setSel(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-2">
          <Stat icon="⭐" value={score} label="Score" />
          <Stat icon="👆" value={moves} label="Moves left" />
          <Stat icon="🏆" value={best} label="Best" />
          {combo > 1 && <Stat icon="🔥" value={`×${combo}`} label="Combo" />}
        </div>
        <IconButton onClick={restart} label="New game">↻</IconButton>
      </div>
      <div className="relative mx-auto w-full max-w-[460px]">
        <div ref={boardRef} onPointerDownCapture={lockBoard} className={`grid grid-cols-8 gap-1 sm:gap-1.5 p-2 rounded-md bg-[#2b2520] select-none transition-shadow ${lockClass}`} onPointerUp={onUp} role="group" aria-label="Match-3 board">
          {grid.map((cell, i) => (
            <button
              key={cell.id}
              onPointerDown={(e) => onDown(i, e)}
              aria-label={`Tile ${i + 1}`}
              className={`crush-tile aspect-square rounded-lg flex items-center justify-center text-lg sm:text-2xl ${sel === i ? 'crush-sel' : ''} ${popping.has(i) ? 'crush-pop' : ''} ${shake.includes(i) ? 'crush-shake' : ''}`}
              style={{ background: cell.t >= 0 ? TILES[cell.t].bg : 'transparent' }}
            >
              <span aria-hidden>{cell.t >= 0 ? TILES[cell.t].icon : ''}</span>
            </button>
          ))}
        </div>
        <Overlay show={over} icon="🍬" lines={[`⭐ ${score}`, `🏆 ${Math.max(best, score)}`]} onReplay={restart} />
      </div>
    </div>
  );
};
