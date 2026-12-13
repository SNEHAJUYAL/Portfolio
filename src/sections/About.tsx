import { GraduationCap, Target, Heart } from 'lucide-react';
import { Reveal, SectionHeader } from '../components/Reveal';
import { profile } from '../data/profile';
import { Clip, Doodle, Pin, Tape } from '../components/Scrap';

const drives = [
  'Turning messy data into clear decisions',
  'Building tools people actually use',
  'Bringing teams together to ship',
];

export const About = () => (
  <section id="about" className="section-container !min-h-0 relative">
    <SectionHeader
      eyebrow="In 30 seconds"
      title="Who I am, professionally"
      intro={
        <>
          I'm an electronics engineer who fell in love with <span className="text-terracotta font-semibold">data</span>. I
          like the moment a messy spreadsheet turns into a clear answer — and I like it even more when that answer helps a
          real person decide something.
        </>
      }
    />

    <div className="max-w-5xl 2xl:max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
      <Reveal className="relative paper-graph rounded-md p-6 pt-8 shadow-polaroid" delay={0}>
        <Tape kind="mint" className="-top-3 left-6" rotate={-6} />
        <GraduationCap className="w-7 h-7 text-terracotta mb-3" />
        <h3 className="font-marker text-xl text-coffee mb-2">Education</h3>
        <p className="font-sans text-coffee/80 text-sm leading-relaxed">
          {profile.education.degree}
          <br />
          <span className="text-coffee/80">{profile.education.school}</span>
        </p>
        <p className="mt-3 font-typewriter text-sm text-coffee">
          {profile.education.years} · CGPA <b className="text-terracotta">{profile.education.cgpa}</b>
        </p>
      </Reveal>

      <Reveal className="relative bg-sticky-yellow p-6 pt-8 shadow-sticky" delay={100}>
        <Pin className="absolute -top-5 left-1/2 -translate-x-1/2" />
        <Target className="w-7 h-7 text-terracotta mb-3" />
        <h3 className="font-marker text-xl text-coffee mb-2">What drives me</h3>
        <ul className="space-y-2 font-sans text-sm text-coffee/85">
          {drives.map((l) => (
            <li key={l} className="flex gap-2">
              <span className="text-terracotta">✓</span>
              {l}
            </li>
          ))}
        </ul>
        <p className="mt-3 font-handwritten text-lg text-coffee/85">Graduating 2027 · New Delhi / remote</p>
      </Reveal>

      <Reveal className="relative paper-lined-margin pl-12 rounded-md p-6 pt-8 shadow-polaroid sm:col-span-2 lg:col-span-1" delay={200}>
        <Clip className="absolute -top-4 right-8" />
        <Doodle kind="heart" className="absolute -right-3 -bottom-3 w-9 h-9" />
        <Heart className="w-7 h-7 text-terracotta mb-3" />
        <h3 className="font-marker text-xl text-coffee mb-2">What I bring</h3>
        <p className="font-sans text-coffee/80 text-sm leading-relaxed">
          Hands-on analysis at <b>Delhi Police</b>, requirements and testing on a live product at <b>Crazibrain</b>, and a track record of
          leading student communities of 200+ members. I can do the analysis <i>and</i> explain it to the room.
        </p>
      </Reveal>
    </div>
  </section>
);
