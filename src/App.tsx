import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Download } from 'lucide-react';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { FraudGame } from './sections/FraudGame';
const GamesPage = lazy(() => import('./sections/games/GamesPage').then((m) => ({ default: m.GamesPage })));
const Dashboards = lazy(() => import('./sections/Dashboards').then((m) => ({ default: m.Dashboards })));
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { Certifications } from './sections/Certifications';
import { BeyondOpener } from './sections/BeyondOpener';
import { Leadership } from './sections/Leadership';
import { Person } from './sections/Person';
import { PhotoGalaxy } from './sections/PhotoGalaxy';
import { Closing } from './sections/Closing';
import { IntroGate } from './components/IntroGate';
import { Marquee } from './components/Marquee';
import { ChapterBar, type Chapter } from './components/ChapterBar';
import { PenguinPet } from './components/PenguinPet';
import { MiniPlayer } from './components/SongPlayer';
import { SongSection } from './sections/SongSection';
import { TornEdge } from './components/Scrap';
import { play } from './lib/sound';
import { profile } from './data/profile';
import './App.css';

type Page = 'work' | 'beyond' | 'games';

// Two "volumes" via the hash so the site works on any static host:
//   /          → Vol. 1, my work
//   /#/beyond  → Vol. 2, leadership & who I am
const pageFromHash = (): Page =>
  window.location.hash.startsWith('#/beyond') ? 'beyond' : window.location.hash.startsWith('#/games') ? 'games' : 'work';

// Funtech-style numbered chapters, spanning both volumes.
const chapters: Chapter[] = [
  { id: 'hero', label: 'Hello', page: 'work' },
  { id: 'about', label: 'About', page: 'work' },
  { id: 'projects', label: 'Projects', page: 'work' },
  { id: 'dashboards', label: 'Dashboards', page: 'work' },
  { id: 'play', label: 'Mini-game', page: 'work' },
  { id: 'experience', label: 'Experience', page: 'work' },
  { id: 'skills', label: 'Skills', page: 'work' },
  { id: 'certifications', label: 'Certifications', page: 'work' },
  { id: 'contact', label: 'Contact', page: 'work' },
  { id: 'beyond-top', label: 'Exploration', page: 'beyond' },
  { id: 'leadership', label: 'Leadership', page: 'beyond' },
  { id: 'person', label: 'How I work', page: 'beyond' },
  { id: 'song', label: 'My song', page: 'beyond' },
  { id: 'life-movie', label: 'Moments', page: 'beyond' },
  { id: 'contact', label: 'Say hello', page: 'beyond' },
  { id: 'arcade', label: 'Arcade', page: 'games' },
];

const titles: Record<Page, string> = {
  work: 'Sneha Juyal — Portfolio',
  beyond: 'Leadership & Who I Am — Sneha Juyal',
  games: 'Arcade — Sneha Juyal',
};

// A torn-out scrapbook sheet: cream paper with ripped top and bottom edges.
const Sheet = ({ children, dots = false }: { children: React.ReactNode; dots?: boolean }) => (
  <div className="relative my-2">
    <TornEdge fill={dots ? '#F7EFDF' : '#FDFBF7'} />
    <div className={dots ? 'bg-[#F7EFDF] paper-sheet-dots' : 'page-cream'}>{children}</div>
    <TornEdge fill={dots ? '#F7EFDF' : '#FDFBF7'} flip />
  </div>
);

const PageSwitch = ({ to, go }: { to: Page; go: (p: Page) => void }) => (
  <section className="px-4 py-20">
    <button
      onClick={() => go(to)}
      className="group block max-w-3xl mx-auto w-full bg-sticky-yellow shadow-sticky p-8 md:p-10 text-left hover:-translate-y-1 hover:shadow-lifted"
      style={{ transform: 'rotate(-0.8deg)' }}
    >
      <span className="font-typewriter text-xs uppercase tracking-widest text-terracotta">
        {to === 'beyond' ? 'Turn the page → Vol. 02' : '← Back to Vol. 01'}
      </span>
      <span className="flex items-center justify-between gap-4 mt-2">
        <span className="font-marker text-3xl md:text-4xl text-coffee">
          {to === 'beyond' ? 'Leadership & the person behind the work' : 'Projects, experience & skills'}
        </span>
        {to === 'beyond' ? (
          <ArrowRight className="w-8 h-8 text-terracotta flex-none group-hover:translate-x-1" />
        ) : (
          <ArrowLeft className="w-8 h-8 text-terracotta flex-none group-hover:-translate-x-1" />
        )}
      </span>
      <span className="block font-sans text-coffee/85 mt-2">
        {to === 'beyond'
          ? 'IEEE Vice Chairperson, a 1,253-participant hackathon, placements for 400 students — and my galaxy of moments.'
          : 'Three case studies, a mini-game, two internships and my certificates.'}
      </span>
    </button>
  </section>
);

function App() {
  const [page, setPage] = useState<Page>(pageFromHash);
  const [scrolled, setScrolled] = useState(false);
  const pendingScroll = useRef<string | null>(null);

  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    document.title = titles[page];
    // New volume opens at the top immediately (no animated scroll from the old position).
    window.scrollTo({ top: 0, behavior: 'instant' });
    const t = setTimeout(() => {
      if (pendingScroll.current) {
        document.getElementById(pendingScroll.current)?.scrollIntoView({ behavior: 'smooth' });
        pendingScroll.current = null;
      }
    }, 150);
    return () => clearTimeout(t);
  }, [page]);

  const go = (p: Page) => {
    play('pop');
    window.location.assign(p === 'beyond' ? '#/beyond' : p === 'games' ? '#/games' : '#/');
  };

  const goTo = (c: Chapter) => {
    if (c.page !== page) {
      pendingScroll.current = c.id;
      go(c.page);
    } else {
      document.getElementById(c.id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const pageTab = (p: Page, label: string, short: string) => (
    <button
      onClick={() => go(p)}
      aria-label={label}
      className={`px-3 min-h-[40px] min-w-[40px] sm:min-h-0 sm:py-1.5 rounded-full text-xs sm:text-sm font-sans whitespace-nowrap ${
        page === p ? 'bg-coffee text-cream' : 'text-coffee/85 hover:text-terracotta'
      }`}
      aria-current={page === p ? 'page' : undefined}
    >
      <span className="sm:hidden" aria-hidden>
        {short}
      </span>
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="relative min-h-screen bg-paper">
      <IntroGate />

      <header className="fixed top-0 inset-x-0 z-50">
        <Marquee />
        <nav className={`transition-all duration-300 ${scrolled ? 'bg-paper/90 backdrop-blur-md shadow-sm' : ''}`}>
          <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
            <button onClick={() => go('work')} className="font-marker text-xl text-coffee hover:text-terracotta min-h-[40px] flex-none">
              Sneha<span className="text-terracotta">.</span>
            </button>
            <div className="flex items-center gap-1 bg-white/70 rounded-full p-1">
              {pageTab('work', 'Vol.1 Work', 'Work')}
              {pageTab('beyond', 'Vol.2 Beyond', 'Beyond')}
              {pageTab('games', 'Vol.3 🎮', '🎮')}
            </div>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener"
              className="flex-none inline-flex items-center gap-2 w-10 sm:w-auto h-10 sm:h-auto justify-center sm:px-4 sm:py-2 bg-terracotta text-white rounded-full text-sm font-sans font-semibold hover:bg-terracotta/90"
              aria-label="Download résumé"
            >
              <Download className="w-4 h-4" /> <span className="hidden sm:inline">Résumé</span>
            </a>
          </div>
        </nav>
      </header>

      <main key={page} className="relative pb-24">
        {page === 'work' ? (
          <>
            <Hero />
            <Sheet>
              <About />
            </Sheet>
            <Projects />
            <Sheet>
              <Suspense fallback={<div id="dashboards" className="min-h-[600px]" />}>
                <Dashboards />
              </Suspense>
            </Sheet>
            <Sheet dots>
              <FraudGame />
            </Sheet>
            <Experience />
            <Sheet>
              <Skills onOpenBeyond={() => go('beyond')} />
            </Sheet>
            <Certifications />
            <PageSwitch to="beyond" go={go} />
            <Closing />
          </>
        ) : page === 'games' ? (
          <Suspense fallback={<div className="min-h-screen" />}>
            <GamesPage />
          </Suspense>
        ) : (
          <>
            <BeyondOpener />
            <Sheet>
              <Leadership />
            </Sheet>
            <Person />
            <Sheet dots>
              <SongSection />
            </Sheet>
            <PhotoGalaxy />
            <PageSwitch to="work" go={go} />
            <Closing />
          </>
        )}
      </main>

      <ChapterBar chapters={chapters} page={page} goTo={goTo} />
      <PenguinPet />
      <MiniPlayer />
    </div>
  );
}

export default App;
