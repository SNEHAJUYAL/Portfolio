import { useEffect, useRef, useState } from 'react';
import { play } from '../lib/sound';
import { useSong } from '../lib/song';

// Pingu — a fluffy baby penguin who lives in the corner of the portfolio.
// • Eyes follow your cursor.
// • Reacts to scrolling (bobs, looks up/down, "wheee" when you scroll fast).
// • Rub your cursor (or finger) over Pingu to pet → happy eyes, blush, hearts.
// • Click / tap to boop. Falls asleep when left alone, wakes on scroll.
// • Comments on the chapter you're reading. Can be tucked away.

type Mood = 'idle' | 'scroll-down' | 'scroll-up' | 'whee' | 'petted' | 'boop' | 'sleep';

const lines: Record<string, string> = {
  hero: 'Hi! I’m Pingu 🐧 rub me to pet!',
  about: 'That’s my human ✨',
  projects: 'She built all of these!',
  dashboards: 'Try the slider! 🎚️',
  play: 'Psst… click the red ones!',
  experience: 'Delhi Police?! So cool 🚓',
  skills: 'So many skills…',
  certifications: 'Shiny certificates! ✨',
  contact: 'Go on, say hi to her 💌',
  'beyond-top': 'Volume 2! My favourite',
  leadership: 'She leads 200+ people!',
  person: 'She’s really kind, I promise 🌱',
  song: 'She has a song! Press play 🎵',
  'life-movie': 'Wheee, photos!',
  arcade: 'Game time! Beat my high score 🎮',
};
const sectionIds = Object.keys(lines);

const readHidden = () => {
  try {
    return localStorage.getItem('pingu-hidden') === '1';
  } catch {
    return false;
  }
};

let heartId = 0;

export const PenguinPet = () => {
  const wrap = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<Mood>('idle');
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);
  const [pets, setPets] = useState(0);
  const [hidden, setHidden] = useState(readHidden);
  const { playing: songPlaying } = useSong();

  const moodTimer = useRef<number>(0);
  const bubbleTimer = useRef<number>(0);
  const lastActive = useRef(Date.now());
  const petDistance = useRef(0);
  const lastPetX = useRef<number | null>(null);
  const moodRef = useRef(mood);
  moodRef.current = mood;

  const setMoodFor = (m: Mood, ms: number) => {
    setMood(m);
    window.clearTimeout(moodTimer.current);
    moodTimer.current = window.setTimeout(() => setMood('idle'), ms);
  };

  const say = (text: string, ms = 2800) => {
    setBubble(text);
    window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubble(null), ms);
  };

  const wake = () => {
    lastActive.current = Date.now();
    if (moodRef.current === 'sleep') setMood('idle');
  };

  // Blinking + falling asleep.
  useEffect(() => {
    const blinkLoop = window.setInterval(() => {
      if (moodRef.current === 'sleep') return;
      setBlink(true);
      window.setTimeout(() => setBlink(false), 140);
    }, 3200 + Math.random() * 1500);
    const sleepCheck = window.setInterval(() => {
      if (Date.now() - lastActive.current > 25000 && moodRef.current === 'idle') {
        setMood('sleep');
        setBubble(null);
      }
    }, 2000);
    return () => {
      window.clearInterval(blinkLoop);
      window.clearInterval(sleepCheck);
    };
  }, []);

  // Eyes follow the pointer.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.4);
      const d = Math.hypot(dx, dy) || 1;
      setLook({ x: (dx / d) * 2.2, y: (dy / d) * 2.2 });
      lastActive.current = Date.now();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // React to scrolling + comment on the chapter in view.
  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let lastSection = '';
    const onScroll = () => {
      wake();
      const now = performance.now();
      const v = (window.scrollY - lastY) / Math.max(1, now - lastT); // px per ms
      lastY = window.scrollY;
      lastT = now;
      const m = moodRef.current;
      if (m !== 'petted' && m !== 'boop') {
        if (Math.abs(v) > 3.5) {
          if (m !== 'whee') say('Wheeeee!', 1200);
          setMoodFor('whee', 500);
        } else if (Math.abs(v) > 0.05) {
          setMoodFor(v > 0 ? 'scroll-down' : 'scroll-up', 350);
        }
      }
      const mid = window.innerHeight * 0.4;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) current = id;
      }
      if (current && current !== lastSection) {
        lastSection = current;
        if (moodRef.current !== 'petted') say(lines[current]);
      }
    };
    const greet = window.setTimeout(() => say(lines.hero, 4000), 1800);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(greet);
    };
  }, []);

  // Petting: rubbing back and forth over Pingu.
  const onPetMove = (e: React.PointerEvent) => {
    wake();
    if (e.pointerType !== 'mouse' && e.buttons === 0) return;
    const x = e.clientX;
    if (lastPetX.current !== null) petDistance.current += Math.abs(x - lastPetX.current);
    lastPetX.current = x;
    if (petDistance.current > 45) {
      petDistance.current = 0;
      const r = wrap.current?.getBoundingClientRect();
      const hx = r ? ((x - r.left) / r.width) * 100 : 50;
      const id = heartId++;
      setHearts((h) => [...h, { id, x: Math.max(10, Math.min(90, hx)) }]);
      window.setTimeout(() => setHearts((h) => h.filter((v) => v.id !== id)), 1100);
      setPets((p) => {
        const n = p + 1;
        if (n === 1) say('Hehe, that tickles 💕');
        else if (n === 12) say('Here, a sunflower for you 🌻', 3500);
        else if (n % 25 === 0) say(`${n} pets! Best human ever 💖`);
        return n;
      });
      if (moodRef.current !== 'petted') play('pop');
      setMoodFor('petted', 900);
    }
  };

  const boop = () => {
    wake();
    play('good');
    setMoodFor('boop', 450);
    say(['Boop!', 'Hey! 😳', 'Again! again!', 'Squish!'][Math.floor(Math.random() * 4)], 1400);
  };

  const toggleHidden = (h: boolean) => {
    setHidden(h);
    try {
      localStorage.setItem('pingu-hidden', h ? '1' : '0');
    } catch {
      /* storage blocked */
    }
    if (!h) say('I’m back! 🐧');
  };

  if (hidden) {
    return (
      <button
        onClick={() => toggleHidden(false)}
        className="fixed bottom-[78px] sm:bottom-4 left-0 z-50 pl-1 pr-3 py-2 bg-white rounded-r-full shadow-sticky font-handwritten text-lg text-coffee hover:pl-3 transition-all"
        aria-label="Bring Pingu the penguin back"
      >
        🐧 Pingu
      </button>
    );
  }

  const eyesHappy = mood === 'petted' || mood === 'boop';
  const eyesClosed = mood === 'sleep' || blink;
  const lookY = mood === 'scroll-down' ? 2 : mood === 'scroll-up' ? -2 : look.y;
  const lookX = mood === 'scroll-down' || mood === 'scroll-up' ? 0 : look.x;
  const blush = mood === 'petted' ? 0.95 : mood === 'boop' ? 0.8 : 0.45;
  const gaveFlower = pets >= 12;

  return (
    <div className="pingu-pet group fixed bottom-[62px] sm:bottom-4 left-1 sm:left-4 z-50 select-none" aria-live="polite">
      {/* Speech bubble */}
      {bubble && (
        <div className="absolute bottom-full left-2 mb-1 w-max max-w-[170px] sm:max-w-[210px] bg-white rounded-2xl rounded-bl-sm px-3 py-2 shadow-sticky font-handwritten text-base sm:text-lg leading-tight text-coffee mochi-bubble">
          {bubble}
        </div>
      )}
      {mood === 'sleep' && (
        <div className="absolute -top-2 right-1 font-pixel text-coffee/80 text-sm mochi-zzz" aria-hidden>
          z<span className="text-xs">z</span><span className="text-[10px]">z</span>
        </div>
      )}

      {hearts.map((h) => (
        <span key={h.id} className="absolute top-6 text-xl mochi-heart pointer-events-none" style={{ left: `${h.x}%` }} aria-hidden>
          💗
        </span>
      ))}

      <button
        onClick={() => toggleHidden(true)}
        className="absolute -top-1 -right-1 z-10 w-5 h-5 rounded-full bg-white/90 shadow text-[11px] leading-none text-coffee/80 hover:text-terracotta opacity-0 group-hover:opacity-100 focus:opacity-100 [@media(hover:none)]:opacity-100"
        aria-label="Tuck Pingu away"
      >
        ×
      </button>

      <div
        ref={wrap}
        role="button"
        tabIndex={0}
        aria-label={`Pingu the penguin. Rub to pet, click to boop. Pets so far: ${pets}`}
        onPointerMove={onPetMove}
        onPointerLeave={() => (lastPetX.current = null)}
        onClick={boop}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), boop())}
        className={`mochi w-[52px] sm:w-[96px] lg:w-[108px] touch-none mochi-${mood} ${songPlaying && mood === 'idle' ? 'mochi-dance' : ''}`}
      >
        <svg viewBox="0 0 120 140" className="w-full overflow-visible">
          <defs>
            <filter id="mochi-fluff" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <radialGradient id="mochi-body" cx="50%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#c9cad0" />
              <stop offset="100%" stopColor="#8e9098" />
            </radialGradient>
            <radialGradient id="mochi-head" cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#4a4b52" />
              <stop offset="100%" stopColor="#202126" />
            </radialGradient>
          </defs>

          {/* snow mound + shadow */}
          <ellipse cx="60" cy="134" rx="46" ry="7" fill="#ffffff" opacity="0.9" />
          <ellipse cx="60" cy="133" rx="34" ry="4" fill="#4A4238" opacity="0.12" />

          <g className="mochi-body">
            {/* feet */}
            <ellipse cx="47" cy="129" rx="9" ry="5" fill="#1d1d21" />
            <ellipse cx="73" cy="129" rx="9" ry="5" fill="#1d1d21" />

            {/* fluffy body */}
            <ellipse cx="60" cy="92" rx="38" ry="38" fill="url(#mochi-body)" filter="url(#mochi-fluff)" />
            <ellipse cx="60" cy="100" rx="25" ry="25" fill="#d6d7dc" opacity="0.55" filter="url(#mochi-fluff)" />

            {/* left flipper */}
            <ellipse className="mochi-flipper-l" cx="26" cy="94" rx="9" ry="19" fill="#868890" filter="url(#mochi-fluff)" transform="rotate(18 26 94)" />

            {/* sunflower (held until gifted) */}
            {!gaveFlower && (
              <g className="mochi-flower">
                <path d="M88 108 Q92 82 99 58" stroke="#5f8f3e" strokeWidth="3" fill="none" strokeLinecap="round" />
                <ellipse cx="91" cy="86" rx="6" ry="3" fill="#6fa34a" transform="rotate(-30 91 86)" />
                {[...Array(12)].map((_, i) => (
                  <ellipse key={i} cx="100" cy="44" rx="3.2" ry="8" fill="#F6C343" stroke="#e0a722" strokeWidth="0.6" transform={`rotate(${i * 30} 100 52)`} />
                ))}
                <circle cx="100" cy="52" r="6.5" fill="#6b4423" />
                <circle cx="98.5" cy="50.5" r="2" fill="#8a5a30" />
              </g>
            )}

            {/* right flipper hugging the flower */}
            <ellipse className="mochi-flipper-r" cx="88" cy="100" rx="9" ry="17" fill="#868890" filter="url(#mochi-fluff)" transform="rotate(-35 88 100)" />

            {/* head */}
            <g className="mochi-head">
              <circle cx="60" cy="52" r="35" fill="url(#mochi-head)" filter="url(#mochi-fluff)" />
              {/* white face mask, split by the dark stripe */}
              <ellipse cx="45.5" cy="60" rx="14.5" ry="18" fill="#f7f6f3" filter="url(#mochi-fluff)" />
              <ellipse cx="74.5" cy="60" rx="14.5" ry="18" fill="#f7f6f3" filter="url(#mochi-fluff)" />
              <ellipse cx="60" cy="56" rx="3.6" ry="15" fill="#26272c" />

              {/* blush */}
              <ellipse cx="39" cy="69" rx="6.5" ry="3.8" fill="#f3a3a3" opacity={blush} />
              <ellipse cx="81" cy="69" rx="6.5" ry="3.8" fill="#f3a3a3" opacity={blush} />

              {/* eyes */}
              {eyesHappy ? (
                <g stroke="#151518" strokeWidth="2.6" fill="none" strokeLinecap="round">
                  <path d="M42 59 Q47 53 52 59" />
                  <path d="M68 59 Q73 53 78 59" />
                </g>
              ) : eyesClosed ? (
                <g stroke="#151518" strokeWidth="2.4" fill="none" strokeLinecap="round">
                  <path d="M42 58 Q47 61 52 58" />
                  <path d="M68 58 Q73 61 78 58" />
                </g>
              ) : (
                <g style={{ transform: `translate(${lookX}px, ${lookY}px)`, transition: 'transform 0.12s ease-out' }}>
                  <circle cx="47" cy="58" r={mood === 'whee' ? 6.5 : 5.2} fill="#151518" />
                  <circle cx="73" cy="58" r={mood === 'whee' ? 6.5 : 5.2} fill="#151518" />
                  <circle cx="48.8" cy="56" r="1.7" fill="#fff" />
                  <circle cx="74.8" cy="56" r="1.7" fill="#fff" />
                  <circle cx="45.6" cy="60" r="0.8" fill="#fff" opacity="0.7" />
                  <circle cx="71.6" cy="60" r="0.8" fill="#fff" opacity="0.7" />
                </g>
              )}

              {/* glossy beak */}
              <ellipse cx="60" cy="70" rx={mood === 'whee' || mood === 'boop' ? 6.5 : 5.5} ry={mood === 'whee' ? 5.5 : 4.2} fill="#141417" />
              <ellipse cx="58.2" cy="68.6" rx="1.8" ry="1.1" fill="#fff" opacity="0.55" />
            </g>
          </g>
        </svg>
      </div>

      {gaveFlower && (
        <span className="absolute -right-3 bottom-3 text-2xl mochi-gift" aria-hidden title="A sunflower from Pingu">
          🌻
        </span>
      )}
    </div>
  );
};
