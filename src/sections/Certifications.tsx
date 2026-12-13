import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Maximize2, X } from 'lucide-react';
import { SectionHeader } from '../components/Reveal';
import { certificates, inProgress } from '../data/profile';
import { Pin } from '../components/Scrap';
import { play } from '../lib/sound';

const SLIDE_MS = 4500;

// Sasuke-Haraguchi-style "works" viewer: a thumbnail rail on the left and a
// big window on the right with stepped pixel corners. Auto-slides; hover pauses.
export const Certifications = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [zoom, setZoom] = useState(false);
  const n = certificates.length;
  const cert = certificates[i];

  useEffect(() => {
    if (paused || zoom) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, zoom, n]);

  const go = (v: number) => {
    play('tick');
    setI((v + n) % n);
  };

  return (
    <section id="certifications" className="section-container !min-h-0 relative">
      <SectionHeader
        eyebrow="Proof on paper"
        eyebrowClass="bg-sticky-yellow text-coffee"
        title="Certifications"
        intro="The certificates behind the stories — they slide on their own, or pick one from the rail."
      />

      <div
        className="max-w-6xl 2xl:max-w-7xl mx-auto grid md:grid-cols-[110px_1fr] gap-5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Thumbnail rail */}
        <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible pb-2 md:pb-0 order-2 md:order-1" role="tablist" aria-label="Certificates">
          {certificates.map((c, k) => (
            <button
              key={c.image}
              role="tab"
              aria-selected={k === i}
              aria-label={`${String(k + 1).padStart(2, '0')}. ${c.title}`}
              onClick={() => go(k)}
              className={`relative flex-none w-24 md:w-full aspect-[4/3] rounded-sm overflow-hidden bg-white p-1 shadow-sticky transition-all ${
                k === i ? 'ring-2 ring-terracotta scale-105' : '[&>img]:opacity-55 hover:[&>img]:opacity-100'
              }`}
            >
              <img src={c.image} alt="" loading="lazy" className="w-full h-full object-cover" />
              <span className="absolute bottom-1 left-1 font-pixel text-[10px] bg-coffee text-cream px-1">{String(k + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>

        {/* Window */}
        <div className="order-1 md:order-2 pixel-window bg-white shadow-polaroid">
          <div className="flex items-center justify-between px-4 py-2 border-b-2 border-dashed border-paper-dark">
            <span className="font-pixel text-xs text-coffee/85">
              CERT_{String(i + 1).padStart(2, '0')}.JPG — {i + 1}/{n}
            </span>
            <div className="flex items-center gap-1">
              <button onClick={() => setPaused(!paused)} className="w-8 h-8 flex items-center justify-center rounded hover:bg-paper" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
                {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button onClick={() => setZoom(true)} className="w-8 h-8 flex items-center justify-center rounded hover:bg-paper" aria-label="View full size">
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1.6fr_1fr]">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[min(56vh,470px)] bg-paper-light overflow-hidden">
              {certificates.map((c, k) => (
                <img
                  key={c.image}
                  src={c.image}
                  alt={k === i ? `${c.title} — ${c.issuer}` : ''}
                  loading={k === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-contain p-4 transition-all duration-700 ${
                    k === i ? 'opacity-100 translate-x-0 blur-0' : k < i ? 'opacity-0 -translate-x-10 blur-sm' : 'opacity-0 translate-x-10 blur-sm'
                  }`}
                />
              ))}
              <button onClick={() => go(i - 1)} className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-sticky flex items-center justify-center" aria-label="Previous certificate">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={() => go(i + 1)} className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-sticky flex items-center justify-center" aria-label="Next certificate">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col justify-center border-t lg:border-t-0 lg:border-l-2 border-dashed border-paper-dark" aria-live="polite">
              <span aria-hidden className="font-pixel text-5xl text-terracotta/80">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-marker text-2xl text-coffee mt-2 leading-tight">{cert.title}</h3>
              <p className="font-handwritten text-xl text-terracotta mt-1">{cert.issuer}</p>
              <p className="font-typewriter text-xs text-coffee/80 mt-1">{cert.date}</p>
              <p className="font-sans text-coffee/80 mt-4 leading-relaxed">{cert.note}</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-paper-dark">
            <div key={`${i}-${paused}`} className={`h-full bg-terracotta ${paused || zoom ? 'w-0' : 'cert-progress'}`} style={{ animationDuration: `${SLIDE_MS}ms` }} />
          </div>
        </div>
      </div>

      {/* In progress */}
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto mt-14">
        <p className="text-center font-handwritten text-2xl text-coffee mb-8">…plus the newest additions ✍️</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {inProgress.map((c, i) => (
            <div
              key={c.title}
              className={`pin-card relative ${c.color} p-5 pt-7 shadow-sticky`}
              style={{ transform: `rotate(${[-1.5, 1, -0.8][i % 3]}deg)` }}
            >
              <Pin className="absolute -top-5 left-1/2 -translate-x-1/2" color={['#D97B6C', '#8FB8A8', '#E8B84A'][i % 3]} />
              <p className="font-typewriter text-[11px] tracking-widest uppercase text-coffee/80">{c.issuer}</p>
              <h3 className="font-marker text-xl text-coffee mt-1">{c.title}</h3>
              <p className="font-sans text-sm text-coffee/85 mt-1">{c.note}</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-2 bg-white/70 rounded-full overflow-hidden">
                  <div className={c.done ? 'h-full w-full bg-sage-ink/80 rounded-full' : 'h-full w-1/2 bg-terracotta/70 rounded-full in-progress-bar'} />
                </div>
                <span className="font-pixel text-[10px] text-coffee/85 uppercase">{c.done ? `Earned · ${c.status}` : c.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {zoom && (
        <div className="fixed inset-0 z-[70] bg-coffee/90 flex items-center justify-center p-4 menu-in" onClick={() => setZoom(false)} role="dialog" aria-modal="true" aria-label={cert.title}>
          <img src={cert.image} alt={cert.title} className="max-h-[90vh] max-w-full rounded shadow-2xl" />
          <button className="absolute top-4 right-4 w-12 h-12 rounded-full bg-cream text-coffee flex items-center justify-center" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
};
