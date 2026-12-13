import { ArrowDown, Download, Github, Linkedin, Mail, MapPin, Sparkles, CalendarDays } from 'lucide-react';
import { profile, quickStats } from '../data/profile';
import { BOOKING_URL } from '../lib/contact';
import { Doodle, Pin, Stamp, Tape } from '../components/Scrap';

const roles = ['ECE + ML/DA · 9.01', 'Vice Chair · IEEE MSIT', 'Microsoft TechJam Finalist', 'Published @ NCI TIDE'];

export const Hero = () => {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative w-full min-h-screen overflow-hidden flex flex-col justify-center">
      <div className="absolute inset-0">
        <img src="/images/hero-bg.webp" alt="" className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/70 via-paper/50 to-paper" />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        {[...Array(5)].map((_, i) => (
          <Sparkles
            key={i}
            className="absolute text-terracotta/25 animate-float"
            style={{
              left: `${8 + i * 20}%`,
              top: `${15 + (i % 3) * 28}%`,
              animationDelay: `${i * 0.6}s`,
              width: 14 + (i % 3) * 8,
              height: 14 + (i % 3) * 8,
            }}
          />
        ))}
      </div>

      <div className="hero-pad relative z-10 w-full max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-10 grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-12 items-center">
        {/* Left: who, what, proof, action */}
        <div className="hero-in">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-sage/25 rounded-full text-sm font-sans text-coffee/85 mb-6">
            <span className="w-2 h-2 rounded-full bg-sage animate-pulse" />
            {profile.availability}
          </span>

          <h1 className="h-hero font-marker text-coffee mb-5">
            Hi, I'm <span className="text-terracotta handwritten-underline">{profile.firstName}</span>
          </h1>

          <p className="font-sans font-semibold text-xl md:text-2xl leading-snug text-coffee mb-5 max-w-xl">
            {profile.headline}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {roles.map((r, i) => (
              <span
                key={r}
                className="px-3 py-1 bg-white/80 rounded-full shadow-sticky font-handwritten text-xl text-coffee"
                style={{ transform: `rotate(${[-2, 1.5, -1, 2][i]}deg)` }}
              >
                {r}
              </span>
            ))}
          </div>

          <p className="text-base md:text-lg font-sans text-coffee/80 leading-relaxed max-w-xl mb-3">
            {profile.pitch}
          </p>
          <p className="flex items-center gap-2 text-sm font-sans text-coffee/80 mb-8">
            <MapPin className="w-4 h-4" /> {profile.location} · ECE (ML & Data Analytics Minor) @ MSIT, Class of 2027
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-6 py-3 bg-terracotta text-white rounded-full font-sans font-semibold shadow-sticker hover:-translate-y-0.5 hover:shadow-lifted"
            >
              <Download className="w-4 h-4" /> Download résumé
            </a>
            {BOOKING_URL && (
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-coffee text-cream rounded-full font-sans font-semibold shadow-sticky hover:-translate-y-0.5"
              >
                <CalendarDays className="w-4 h-4" /> Book a call
              </a>
            )}
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-coffee rounded-full font-sans font-semibold shadow-sticky hover:-translate-y-0.5"
            >
              See my projects <ArrowDown className="w-4 h-4" />
            </button>
          <div className="flex items-center gap-2 sm:ml-2">
            {[
              { href: profile.linkedin, icon: Linkedin, label: 'LinkedIn' },
              { href: profile.github, icon: Github, label: 'GitHub' },
              { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 rounded-full bg-white/80 flex items-center justify-center shadow-sticky hover:-translate-y-1 hover:text-terracotta text-coffee"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
            </div>
          </div>

        </div>

        {/* Right: moodboard collage — polaroid, notes, ticket, stamp, doodles */}
        <div className="relative mx-auto w-full max-w-[380px] hero-in" style={{ animationDelay: '150ms' }}>
          <div className="absolute inset-4 -rotate-3 paper-graph rounded-sm shadow-sticky" aria-hidden />
          <figure className="polaroid hero-photo relative mx-auto max-w-[290px] w-[78%]" style={{ transform: 'rotate(3deg)' }}>
            <Tape kind="mint" className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} />
            <div className="w-full aspect-[4/5] rounded-sm overflow-hidden bg-gradient-to-b from-[#f6dccf] via-[#f3e3cf] to-[#e7d5bb] relative">
              <div className="absolute inset-0 paper-dots opacity-40" aria-hidden />
              <img src={profile.photo} width={640} height={751} fetchPriority="high" alt="Portrait of Sneha Juyal" className="relative w-full h-full object-cover object-[50%_30%] scale-[1.12] origin-bottom" />
            </div>
            <figcaption className="absolute bottom-3 left-0 right-0 text-center font-handwritten text-xl text-coffee/80">
              that's me :)
            </figcaption>
          </figure>

          <div className="sticky-note bg-sticky-yellow absolute -left-1 top-6 font-handwritten text-lg text-coffee" style={{ transform: 'rotate(-7deg)' }}>
            <Tape kind="pink" className="-top-2.5 left-3 !w-12 !h-4" rotate={-10} />
            9.01 CGPA ✏️
          </div>
          <div className="sticky-note bg-sticky-pink absolute -right-2 bottom-28 font-handwritten text-lg text-coffee leading-tight" style={{ transform: 'rotate(6deg)' }}>
            <Pin className="absolute -top-6 left-1/2 -translate-x-1/2 !w-6 !h-8" color="#8FB8A8" />
            Hackathon<br />Finalist 🏆
          </div>

          {/* latest role card */}
          <div className="absolute -left-4 bottom-10 bg-white rounded-md shadow-sticky px-3 py-2 flex items-center gap-2" style={{ transform: 'rotate(-5deg)' }}>
            <Tape kind="kraft" className="-top-2.5 left-1/2 -translate-x-1/2 !w-12 !h-4" rotate={4} />
            <img src="/logos/crazibrain.png" alt="Crazibrain Solutions logo" className="w-9 h-9 object-contain" />
            <span className="font-sans text-[11px] leading-tight text-coffee">
              <span className="block font-typewriter text-[9px] tracking-widest text-coffee/80">LATEST ROLE</span>
              BA Intern @ Crazibrain
            </span>
          </div>

          {/* publication label */}
          <div className="absolute right-0 -bottom-2 ticket font-typewriter text-[11px] text-coffee" style={{ transform: 'rotate(4deg)' }}>
            <span className="block text-[9px] tracking-widest">PUBLISHED</span>
            NCI TIDE ’25
          </div>
          <Stamp className="absolute right-2 top-2 bg-cream/70">MSIT · 2027</Stamp>
          <Doodle kind="star" className="absolute -right-4 top-1/3 w-10 h-10" color="#E8B84A" />
          <Doodle kind="heart" className="absolute left-1/2 -bottom-5 w-8 h-8" />
          <Doodle kind="arrow" className="absolute -left-14 top-24 w-14 h-14 hidden xl:block" color="#4A4238" />
        </div>
      </div>

      {/* Proof strip — the 5-second scan for recruiters */}
      <div className="relative z-10 w-full">
        <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 pb-24 lg:pb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {quickStats.map((s, i) => (
              <div
                key={s.label}
                className={`relative px-4 py-4 text-center shadow-sticky ${['bg-sticky-yellow', 'bg-sticky-pink', 'bg-sticky-blue', 'bg-sticky-green'][i]}`}
                style={{ transform: `rotate(${[-2, 1.5, -1, 2][i]}deg)` }}
              >
                <Tape kind={(['kraft', 'mint', 'pink', 'yellow'] as const)[i]} className="-top-2.5 left-1/2 -translate-x-1/2 !w-14 !h-4" rotate={[-4, 3, -2, 5][i]} />
                                <p className="font-marker text-3xl text-terracotta">{s.value}</p>
                <p className="text-xs font-sans text-coffee/80 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
