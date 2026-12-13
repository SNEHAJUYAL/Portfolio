import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { SectionHeader } from '../components/Reveal';
import { photos } from '../data/profile';
import { play } from '../lib/sound';

// Daiki-design's "galaxy of structures", re-drawn on scrapbook paper:
// a spiral of ink dots with polaroids orbiting around it. Hover to pause,
// click a photo to open it.
const INNER = 4;

export const PhotoGalaxy = () => {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const paused = useRef(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const st = stage.current;
    const cv = canvas.current;
    if (!st || !cv) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const g = cv.getContext('2d');
    const dots = [...Array(520)].map((_, k) => {
      const arm = k % 3;
      const r = Math.pow(Math.random(), 0.6);
      return { arm, r, jitter: (Math.random() - 0.5) * 0.5, size: Math.random() * 1.8 + 0.4, hue: Math.random() };
    });

    let angle = 0, raf = 0, w = 0, h = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && st.clientWidth > 0;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(st);
    const resize = () => {
      w = st.clientWidth;
      h = st.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = w * dpr;
      cv.height = h * dpr;
      g?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const frame = () => {
      if (!paused.current && !reduce) angle += 0.0025;
      const cx = w / 2, cy = h / 2;
      const rx = Math.min(w * 0.42, 460), ry = rx * 0.38;

      if (g) {
        g.clearRect(0, 0, w, h);
        for (const d of dots) {
          const theta = d.r * 5.5 + (d.arm * Math.PI * 2) / 3 + d.jitter + angle * 2;
          const x = cx + Math.cos(theta) * d.r * rx * 1.05;
          const y = cy + Math.sin(theta) * d.r * ry * 1.05;
          g.globalAlpha = 0.25 + (1 - d.r) * 0.6;
          g.fillStyle = d.hue < 0.55 ? '#D97B6C' : d.hue < 0.85 ? '#4A4238' : '#8FB8A8';
          g.beginPath();
          g.arc(x, y, d.size, 0, Math.PI * 2);
          g.fill();
        }
        g.globalAlpha = 1;
      }

      cards.current.forEach((el, k) => {
        if (!el) return;
        // Two orbits: an inner ring spinning one way, an outer ring the other.
        const inner = k < INNER;
        const n = inner ? INNER : photos.length - INNER;
        const idx = inner ? k : k - INNER;
        const a = (inner ? -angle * 1.4 : angle) + (idx / n) * Math.PI * 2 + (inner ? 0.4 : 0);
        const depth = (Math.sin(a) + 1) / 2; // 0 back → 1 front
        const ringScale = inner ? 0.58 : 1;
        const x = Math.cos(a) * rx * ringScale;
        const y = Math.sin(a) * ry * ringScale;
        el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${0.62 + depth * 0.48}) rotate(${(k % 2 ? 1 : -1) * 4}deg)`;
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.opacity = String(0.45 + depth * 0.55);
        el.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 6}px)` : 'none';
      });
      raf = visible ? requestAnimationFrame(frame) : 0;
    };
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="life-movie" className="section-container !min-h-0 relative overflow-hidden">
      <SectionHeader
        eyebrow="Beyond the résumé · Part 3"
        eyebrowClass="bg-sticky-pink text-coffee"
        title="My galaxy of moments"
        intro={
          <>
            If my life were a film, these would be the scenes I'd never skip.{' '}
            <span className="font-handwritten text-xl text-terracotta">Not perfect. Not planned. But real.</span>
          </>
        }
      />

      {/* Phones: a swipeable strip — orbiting cards are too small to tap reliably. */}
      <div className="sm:hidden -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4" aria-label="Photos">
        {photos.map((p, k) => (
          <button
            key={p.src}
            onClick={() => {
              play('pop');
              setOpen(k);
            }}
            className="snap-center flex-none w-44 bg-white p-2 pb-8 shadow-polaroid relative"
            style={{ transform: `rotate(${k % 2 ? 1.5 : -1.5}deg)` }}
            aria-label={`Open photo: ${p.caption}`}
          >
            <img src={p.src} alt="" loading="lazy" className="w-full aspect-square object-cover object-top" />
            <span className="absolute bottom-1.5 inset-x-1 text-center font-handwritten text-sm text-coffee/85 leading-tight line-clamp-2">{p.caption}</span>
          </button>
        ))}
      </div>

      <div
        ref={stage}
        className="hidden sm:block relative max-w-6xl mx-auto h-[min(560px,78vh)] min-h-[460px]"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        <canvas ref={canvas} className="absolute inset-0 w-full h-full" aria-hidden />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-[150] bg-cream/85 backdrop-blur-sm px-5 py-2 rounded-sm shadow-sticky -rotate-2">
          <p className="font-serif italic text-4xl sm:text-6xl text-coffee/90">Sneha</p>
          <p className="font-pixel text-[10px] tracking-[0.3em] text-coffee/80 mt-1">BHOPAL · KOTDWARA · DELHI</p>
        </div>
        {photos.map((p, k) => (
          <button
            key={p.src}
            ref={(el) => {
              cards.current[k] = el;
            }}
            onClick={() => {
              play('pop');
              setOpen(k);
            }}
            className="absolute left-1/2 top-1/2 w-20 sm:w-28 lg:w-32 bg-white p-2 pb-7 shadow-polaroid will-change-transform hover:!opacity-100"
            aria-label={`Open photo: ${p.caption}`}
          >
            <img src={p.src} alt="" loading="lazy" className="w-full aspect-square object-cover object-top" />
            <span className="absolute bottom-1 inset-x-0 text-center font-handwritten text-sm sm:text-base text-coffee/80 truncate px-1">{p.caption}</span>
          </button>
        ))}
      </div>
      <p className="text-center font-handwritten text-xl text-coffee/80 -mt-2">
        <span className="sm:hidden">swipe · tap a photo to open it</span>
        <span className="hidden sm:inline">hover to pause · click a photo to open it</span>
      </p>

      {open !== null && (
        <div className="fixed inset-0 z-[70] bg-coffee/90 flex items-center justify-center p-4 menu-in" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={photos[open].caption}>
          <figure className="bg-white p-4 pb-12 max-w-lg w-full shadow-2xl relative" style={{ transform: 'rotate(-1.5deg)' }}>
            <img src={photos[open].src} alt={photos[open].caption} className="w-full max-h-[70vh] object-contain" />
            <figcaption className="absolute bottom-3 inset-x-0 text-center font-handwritten text-2xl text-coffee">{photos[open].caption}</figcaption>
          </figure>
          <button className="absolute top-4 right-4 w-12 h-12 rounded-full bg-cream text-coffee flex items-center justify-center" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
};
