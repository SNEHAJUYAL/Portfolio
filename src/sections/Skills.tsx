import { Reveal, SectionHeader } from '../components/Reveal';
import { Doodle, Pin, SavePill, Tape } from '../components/Scrap';
import { skillGroups } from '../data/profile';

// A Pinterest-style board: pins of different papers and heights in a masonry layout.
const looks = [
  { paper: 'bg-sticky-yellow', deco: 'tape', tape: 'pink', rot: -1.5 },
  { paper: 'paper-lined', deco: 'pin', pin: '#D97B6C', rot: 1 },
  { paper: 'paper-graph', deco: 'tape', tape: 'mint', rot: -0.6 },
  { paper: 'bg-sticky-pink', deco: 'pin', pin: '#8FB8A8', rot: 1.4 },
  { paper: 'paper-kraft', deco: 'tape', tape: 'grid', rot: -1 },
  { paper: 'paper-dots', deco: 'pin', pin: '#E8B84A', rot: 0.8 },
] as const;

export const Skills = ({ onOpenBeyond }: { onOpenBeyond: () => void }) => (
  <section id="skills" className="section-container !min-h-0 relative">
    <SectionHeader
      eyebrow="My toolkit · pinned"
      eyebrowClass="bg-sticky-blue text-coffee"
      title="Skills, explained"
      intro="A list of logos says little. Here's my board — what each skill means in my hands, and where you can see the proof."
    />

    <div className="max-w-6xl 2xl:max-w-7xl mx-auto masonry columns-1 sm:columns-2 lg:columns-3">
      {skillGroups.map((g, i) => {
        const look = looks[i % looks.length];
        return (
          <Reveal key={g.title} delay={(i % 3) * 100}>
            <article
              className={`pin-card ${look.paper} rounded-md p-6 pt-8 shadow-sticky`}
              style={{ transform: `rotate(${look.rot}deg)` }}
            >
              <SavePill />
              {look.deco === 'tape' ? (
                <Tape kind={look.tape} className="-top-3 left-1/2 -translate-x-1/2" rotate={i % 2 ? 4 : -4} />
              ) : (
                <Pin color={look.pin} className="absolute -top-5 left-1/2 -translate-x-1/2" />
              )}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl" aria-hidden>
                  {g.emoji}
                </span>
                <h3 className="font-marker text-2xl text-coffee leading-tight">{g.title}</h3>
              </div>
              <p className="font-sans text-coffee/85 leading-relaxed mb-4">{g.story}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {g.skills.map((s) => (
                  <span key={s} className="px-2 py-0.5 bg-white/75 rounded-full text-xs font-typewriter text-coffee border border-coffee/10">
                    {s}
                  </span>
                ))}
              </div>
              <div className="pt-3 border-t border-dashed border-coffee/25">
                <span className="font-typewriter text-[11px] uppercase tracking-wider text-terracotta">Proof</span>
                {g.proof.endsWith('→') ? (
                  <button onClick={onOpenBeyond} className="block text-left font-handwritten text-xl text-coffee hover:text-terracotta underline decoration-dotted">
                    {g.proof}
                  </button>
                ) : (
                  <p className="font-handwritten text-lg text-coffee/85 leading-snug">{g.proof}</p>
                )}
              </div>
              {i === 0 && <Doodle kind="star" className="absolute right-1 sm:-right-3 -bottom-3 w-9 h-9" color="#E8B84A" />}
            </article>
          </Reveal>
        );
      })}
    </div>
  </section>
);
