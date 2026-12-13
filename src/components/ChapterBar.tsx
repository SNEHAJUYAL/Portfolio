import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, LayoutGrid, X, Volume2, VolumeX } from 'lucide-react';
import { play, setSound, useSound } from '../lib/sound';
import { track } from '../lib/analytics';

export interface Chapter {
  id: string;
  label: string;
  page: 'work' | 'beyond' | 'games';
}

// Slot-machine digit, Funtech-style: the column of 0–9 slides to the value.
const RollingDigit = ({ d }: { d: number }) => (
  <span className="inline-block h-[1em] overflow-hidden leading-none align-top">
    <span className="flex flex-col transition-transform duration-500 ease-out" style={{ transform: `translateY(-${d}em)` }}>
      {[...Array(10)].map((_, i) => (
        <span key={i} className="h-[1em]">
          {i}
        </span>
      ))}
    </span>
  </span>
);

const Counter = ({ n }: { n: number }) => (
  <span className="font-pixel tabular-nums">
    <RollingDigit d={Math.floor(n / 10)} />
    <RollingDigit d={n % 10} />
  </span>
);

export const ChapterBar = ({
  chapters,
  page,
  goTo,
}: {
  chapters: Chapter[];
  page: 'work' | 'beyond' | 'games';
  goTo: (c: Chapter) => void;
}) => {
  const [current, setCurrent] = useState(0);
  const [menu, setMenu] = useState(false);
  const sound = useSound();

  // Track which chapter is in view on the current page.
  useEffect(() => {
    const onPage = chapters.filter((c) => c.page === page);
    const update = () => {
      const mid = window.innerHeight * 0.4;
      let best = onPage[0];
      for (const c of onPage) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= mid) best = c;
      }
      setCurrent(chapters.indexOf(best));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [chapters, page]);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  const jump = (i: number) => {
    const c = chapters[Math.max(0, Math.min(chapters.length - 1, i))];
    play('pop');
    track('chapter_jump', { chapter: c.label, volume: c.page });
    setMenu(false);
    goTo(c);
  };

  const cur = chapters[current];
  const btn = 'flex items-center gap-2 px-3 sm:px-4 h-11 rounded-full font-pixel text-xs uppercase';

  return (
    <>
      <div className="fixed bottom-3 inset-x-0 z-50 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 bg-coffee/95 text-cream rounded-full p-1.5 shadow-lifted backdrop-blur">
          <button onClick={() => jump(current - 1)} disabled={current === 0} className={`${btn} hover:bg-cream/10 disabled:opacity-30`} aria-label="Prev chapter">
            <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Prev</span>
          </button>

          <button onClick={() => setMenu(true)} className={`${btn} bg-terracotta hover:bg-terracotta/90 min-w-[9.5rem] sm:min-w-[13rem] justify-center`}>
            <LayoutGrid className="w-4 h-4" aria-hidden />
            <span className="sr-only">Open chapter menu — chapter {current + 1} of {chapters.length}:</span>
            <span aria-hidden className="contents"><Counter n={current + 1} /></span>
            <span aria-hidden>/{String(chapters.length).padStart(2, '0')}</span>
            <span className="sr-only sm:not-sr-only sm:inline truncate max-w-[7rem] normal-case font-sans text-sm">{cur?.label}</span>
          </button>

          <button onClick={() => jump(current + 1)} disabled={current === chapters.length - 1} className={`${btn} hover:bg-cream/10 disabled:opacity-30`} aria-label="Next chapter">
            <span className="hidden sm:inline">Next</span> <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setSound(!sound);
              if (!sound) setTimeout(() => play('good'), 0);
            }}
            className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-cream/10"
            aria-label={sound ? 'Turn sound off' : 'Turn sound on'}
            aria-pressed={sound}
          >
            {sound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-60" />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="fixed inset-0 z-[60] bg-paper overflow-y-auto menu-in" role="dialog" aria-modal="true" aria-label="Chapters">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
            <div className="flex items-center justify-between mb-10">
              <p className="font-pixel text-sm text-coffee/85">INDEX — {chapters.length} CHAPTERS</p>
              <button onClick={() => setMenu(false)} className="w-12 h-12 rounded-full bg-coffee text-cream flex items-center justify-center" aria-label="Close menu">
                <X className="w-5 h-5" />
              </button>
            </div>
            {(['work', 'beyond', 'games'] as const).map((p) => (
              <div key={p} className="mb-12">
                <h2 className="font-serif italic text-4xl sm:text-5xl text-coffee mb-6">
                  {p === 'work' ? 'Vol. 1 — My Work' : p === 'beyond' ? 'Vol. 2 — Beyond the Résumé' : 'Vol. 3 — Game 🎮'}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {chapters.map((c, i) =>
                    c.page !== p ? null : (
                      <button
                        key={`${c.page}-${c.id}`}
                        onClick={() => jump(i)}
                        className={`group text-left p-5 rounded-lg border-2 transition-all hover:-translate-y-1 hover:shadow-lifted ${
                          i === current ? 'bg-terracotta text-white border-terracotta' : 'bg-white border-paper-dark hover:border-terracotta'
                        }`}
                        style={{ transform: `rotate(${[-1.2, 0.8, -0.5, 1][i % 4]}deg)` }}
                      >
                        <span className={`font-pixel text-3xl ${i === current ? 'text-white' : 'text-terracotta'}`}>{String(i + 1).padStart(2, '0')}.</span>
                        <span className="block font-marker text-xl mt-2">{c.label}</span>
                      </button>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
