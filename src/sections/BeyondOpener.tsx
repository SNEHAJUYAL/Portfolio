import { leadership } from '../data/profile';

// Layrid "Exploration"-style opener: a wide, slowly drifting photo band with
// an editorial caption grid underneath.
export const BeyondOpener = () => (
  <section id="beyond-top" className="pt-28 pb-10 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <div className="relative h-[42vh] min-h-[260px] overflow-hidden rounded-sm shadow-polaroid">
        <img src="/photos/ieee-day-2026.webp" alt="" className="absolute inset-0 w-full h-full object-cover drift" />
        <img src="/photos/ieee-day-2026.webp" alt="" className="absolute inset-0 w-full h-full object-cover drift-ghost mix-blend-multiply" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee/50 to-transparent" />
        <p className="absolute bottom-4 left-5 font-pixel text-xs text-cream tracking-widest">VOL. 02 — BEYOND THE RÉSUMÉ</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-[1.4fr_1.3fr_1fr_1fr] gap-6 mt-8 border-t-2 border-coffee pt-5">
        <h1 className="col-span-2 lg:col-span-1 font-serif italic text-5xl xl:text-6xl text-coffee leading-none blur-in">Exploration</h1>
        <p className="col-span-2 lg:col-span-1 font-sans text-sm text-coffee/80 leading-relaxed">
          The work tells you what I can do. This volume shows how I do it — the teams I've led, how I treat people, and the
          moments in between.
        </p>
        <div className="font-sans text-sm text-coffee/80">
          <p className="font-typewriter text-xs uppercase text-coffee/80 mb-1">Recent roles</p>
          {leadership.filter((r) => r.period.includes('2026') && !r.title.startsWith('Jury')).slice(0, 3).map((r) => (
            <p key={r.title}>
              {r.title.split(' ·')[0]}, {r.org.replace(' Student Branch', '').replace('Institution’s Innovation Council (IIC), MSIT', 'IIC MSIT')}
            </p>
          ))}
        </div>
        <ol className="font-sans text-sm text-coffee/80 space-y-0.5">
          <li><span className="font-pixel text-xs text-terracotta mr-2">01</span>Leadership</li>
          <li><span className="font-pixel text-xs text-terracotta mr-2">02</span>How I work</li>
          <li><span className="font-pixel text-xs text-terracotta mr-2">03</span>Galaxy of moments</li>
        </ol>
      </div>
    </div>
  </section>
);
