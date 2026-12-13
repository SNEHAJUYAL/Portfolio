import { MapPin } from 'lucide-react';
import { Reveal, SectionHeader } from '../components/Reveal';
import { profile, roots, values } from '../data/profile';

export const Person = () => (
  <section id="person" className="section-container !min-h-0 relative">
    <SectionHeader
      eyebrow="Beyond the résumé · Part 2"
      eyebrowClass="bg-sage/25 text-coffee"
      title="The person behind the work"
      intro="Grades and metrics tell you what I've done. This tells you what it's like to work with me."
    />

    <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
      {/* Letter-style intro */}
      <Reveal>
        <div className="relative bg-paper-light rounded-md shadow-polaroid p-8 paper-lines" style={{ transform: 'rotate(-1deg)' }}>
          <div className="washi-tape -top-3 left-10 w-24" />
          <p className="font-handwritten text-2xl text-coffee leading-relaxed">Dear reader,</p>
          <p className="font-handwritten text-xl text-coffee/85 leading-relaxed mt-3">
            I grew up moving between cities — Bhopal, the hills of Kotdwara, and now Delhi. Every move taught me the same
            thing: walk into a new room, listen first, and find where I can be useful.
          </p>
          <p className="font-handwritten text-xl text-coffee/85 leading-relaxed mt-3">
            That's still how I work. I'm the person who asks "why?" one more time, who stays back to fix the broken
            thing, and who makes sure the quiet person in the meeting gets heard.
          </p>
          <p className="font-handwritten text-xl text-coffee/85 leading-relaxed mt-3">
            I'm curious, stubborn about quality, and genuinely happiest when a team wins together.
          </p>
          <p className="font-handwritten text-2xl text-terracotta mt-5">— {profile.firstName}</p>
        </div>

        <ol className="mt-10 space-y-3">
          {roots.map((r, i) => (
            <li key={r.place} className="flex items-start gap-3">
              <span className="flex-none w-8 h-8 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <p className="font-sans font-semibold text-coffee">
                  {i + 1}. {r.place}
                </p>
                <p className="font-sans text-sm text-coffee/80">{r.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      {/* How I work */}
      <div>
        <h3 className="font-marker text-2xl text-coffee mb-6">How I work</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <div
                className={`${['bg-sticky-yellow', 'bg-sticky-blue', 'bg-sticky-green', 'bg-sticky-pink'][i]} sticky-note h-full`}
                style={{ transform: `rotate(${[-1.5, 1, 1.2, -0.8][i]}deg)` }}
              >
                <span className="text-3xl" aria-hidden>
                  {v.emoji}
                </span>
                <h4 className="font-handwritten text-2xl text-coffee leading-tight mt-2 mb-2">{v.title}</h4>
                <p className="font-sans text-sm text-coffee/80 leading-relaxed">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
