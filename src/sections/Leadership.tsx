import { Trophy } from 'lucide-react';
import { Reveal, SectionHeader } from '../components/Reveal';
import { achievements, leadership } from '../data/profile';
import { Pin, SavePill, Stamp, Tape } from '../components/Scrap';

export const Leadership = () => (
  <section id="leadership" className="section-container !min-h-0 relative">
    <SectionHeader
      eyebrow="Beyond the résumé · Part 1"
      title="Leadership"
      intro="Leading isn't a title for me — it's the habit of noticing what's stuck and getting people moving again. Here's where I've done that."
    />

    <div className="max-w-6xl 2xl:max-w-7xl mx-auto masonry columns-1 md:columns-2">
      {leadership.map((r, i) => (
        <Reveal key={r.title} delay={(i % 2) * 120} as="article">
          <div
            className={`pin-card rounded-md shadow-polaroid p-6 sm:p-7 pt-9 ${['paper-lined-margin pl-12 sm:pl-12', 'bg-white', 'paper-graph', 'bg-sticky-yellow'][i % 4]}`}
            style={{ transform: `rotate(${[-0.8, 0.7, 0.5, -0.6][i % 4]}deg)` }}
          >
            <SavePill />
            {i % 2 === 0 ? (
              <Pin color={['#D97B6C', '#8FB8A8'][(i / 2) % 2]} className="absolute -top-5 left-1/2 -translate-x-1/2" />
            ) : (
              <Tape kind={i === 1 ? 'blue' : 'kraft'} className="-top-3 right-10" rotate={5} />
            )}
            {r.photo && (
              <figure className="-mx-2 sm:-mx-3 mb-5 bg-white p-2 pb-7 shadow-polaroid relative" style={{ transform: 'rotate(-1deg)' }}>
                <img src={r.photo.src} alt={r.photo.caption} loading="lazy" className="w-full aspect-[16/9] object-cover" />
                <figcaption className="absolute bottom-1 inset-x-0 text-center font-handwritten text-base text-coffee/80">{r.photo.caption}</figcaption>
              </figure>
            )}
            {r.period.includes('Present') && <Stamp className="absolute right-3 top-3 !text-[10px]">Current</Stamp>}
            <div className="flex items-start gap-4 mb-4 pr-16">
              <span className={`flex-none w-14 h-14 ${r.color} rounded-full flex items-center justify-center text-2xl shadow-sticky`} aria-hidden>
                {r.emoji}
              </span>
              <div>
                <h3 className="font-marker text-2xl text-coffee leading-tight">{r.title}</h3>
                <p className="font-handwritten text-xl text-terracotta">{r.org}</p>
                <p className="font-typewriter text-xs text-coffee/80 mt-0.5">{r.period}</p>
              </div>
            </div>
            <p className="font-sans font-semibold text-coffee mb-2">{r.impact}</p>
            <p className="font-sans text-coffee/80 leading-relaxed">{r.detail}</p>
            {r.link && (
              <a href={r.link.href} target="_blank" rel="noopener noreferrer" className="mt-4 mr-3 inline-flex items-center gap-1 font-handwritten text-xl text-terracotta underline decoration-wavy underline-offset-4 hover:text-coffee">
                ↗ {r.link.label}
              </a>
            )}
            {r.stat && (
              <div className="mt-5 inline-flex items-baseline gap-2 px-4 py-2 bg-paper rounded-full">
                <span className="font-marker text-2xl text-terracotta">{r.stat.value}</span>
                <span className="font-sans text-sm text-coffee/85">{r.stat.label}</span>
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </div>

    <Reveal className="max-w-6xl mx-auto mt-10">
      <h3 className="flex items-center justify-center gap-2 font-handwritten text-3xl text-coffee mb-6">
        <Trophy className="w-6 h-6 text-terracotta" /> Wins along the way
      </h3>
      <div className="flex flex-wrap justify-center gap-4">
        {achievements.map((a, i) => (
          <div
            key={a.title}
            className="bg-white/90 rounded-full pl-5 pr-6 py-3 shadow-sticky flex items-center gap-3"
            style={{ transform: `rotate(${[-2, 1.5, -1, 2][i % 4]}deg)` }}
          >
            <span className="text-xl" aria-hidden>🏅</span>
            <div>
              <p className="font-sans font-semibold text-coffee text-sm">{a.title}</p>
              <p className="font-sans text-xs text-coffee/80">{a.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  </section>
);
