import { useEffect, useMemo, useRef, useState } from 'react';
import { play } from '../../lib/sound';
import { IconButton, Overlay, Stat } from './shared';
import { readBest, saveBest } from './storage';

// 30-second typing sprint with data-flavoured words. Space submits a word.
const WORDS = (
  'select from where join group order limit pandas python insight dashboard metric query table model revenue churn cohort ' +
  'data chart filter merge index value trend forecast segment retention funnel growth tableau excel pivot sum average count ' +
  'customer product market sales report stakeholder sprint analysis signal noise outlier sample mean median variance cluster'
).split(' ');

const SECONDS = 30;
const makeWords = () => Array.from({ length: 80 }, () => WORDS[Math.floor(Math.random() * WORDS.length)]);

export const KeyboardSprint = () => {
  const [words, setWords] = useState(makeWords);
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [results, setResults] = useState<boolean[]>([]);
  const [left, setLeft] = useState(SECONDS);
  const [running, setRunning] = useState(false);
  const [best, setBest] = useState(() => readBest('typing-best'));
  const input = useRef<HTMLInputElement>(null);
  const finished = left === 0;

  const correctChars = useMemo(() => results.reduce((n, ok, i) => (ok ? n + words[i].length + 1 : n), 0), [results, words]);
  const wpm = Math.round(correctChars / 5 / ((SECONDS - left || 1) / 60));
  const accuracy = results.length ? Math.round((results.filter(Boolean).length / results.length) * 100) : 100;

  useEffect(() => {
    if (!running || finished) return;
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [running, finished]);

  useEffect(() => {
    if (finished) {
      setRunning(false);
      play('win');
      const final = Math.round(correctChars / 5 / (SECONDS / 60));
      if (final > best) {
        setBest(final);
        saveBest('typing-best', final);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const onChange = (v: string) => {
    if (finished) return;
    if (!running) setRunning(true);
    if (v.endsWith(' ')) {
      const ok = v.trim() === words[idx];
      play(ok ? 'tick' : 'bad');
      setResults((r) => [...r, ok]);
      setIdx((i) => i + 1);
      setTyped('');
    } else setTyped(v);
  };

  const restart = () => {
    setWords(makeWords());
    setIdx(0);
    setTyped('');
    setResults([]);
    setLeft(SECONDS);
    setRunning(false);
    setTimeout(() => input.current?.focus(), 0);
  };

  const view = words.slice(Math.max(0, idx - 4), idx + 14);
  const offset = Math.max(0, idx - 4);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-2">
          <Stat icon="⏱️" value={`${left}s`} label="Time left" />
          <Stat icon="⚡" value={running || finished ? wpm : 0} label="Words per minute" />
          <Stat icon="🎯" value={`${accuracy}%`} label="Accuracy" />
          <Stat icon="🏆" value={best} label="Best WPM" />
        </div>
        <IconButton onClick={restart} label="New game">↻</IconButton>
      </div>
      <div className="relative mx-auto w-full max-w-[640px]">
        <div className="rounded-md bg-[#2b2520] p-4 sm:p-6" onClick={() => input.current?.focus()}>
          <p className="font-typewriter text-lg sm:text-2xl leading-relaxed text-cream/65 min-h-[6.5rem] break-words">
            {view.map((w, k) => {
              const i = offset + k;
              const state = i < idx ? (results[i] ? 'text-[#8fd1b5]' : 'text-[#f08f7d] line-through') : i === idx ? 'text-cream bg-cream/10 rounded px-1' : '';
              return (
                <span key={i} className={`${state} mr-2 inline-block`}>
                  {i === idx
                    ? w.split('').map((ch, j) => (
                        <span key={j} className={j < typed.length ? (typed[j] === ch ? 'text-[#8fd1b5]' : 'text-[#f08f7d]') : ''}>
                          {ch}
                        </span>
                      ))
                    : w}
                </span>
              );
            })}
          </p>
          <input
            ref={input}
            value={typed}
            onChange={(e) => onChange(e.target.value)}
            disabled={finished}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Type the highlighted word, then press space"
            className="mt-4 w-full bg-cream/10 text-cream font-typewriter text-lg rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-terracotta placeholder:text-cream/30"
            placeholder="⌨️ ▸"
          />
        </div>
        <Overlay show={finished} icon="⌨️" lines={[`⚡ ${wpm} WPM`, `🎯 ${accuracy}%`]} onReplay={restart} />
      </div>
    </div>
  );
};
