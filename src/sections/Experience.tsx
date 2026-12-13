import { Reveal, SectionHeader } from '../components/Reveal';
import { jobs } from '../data/profile';
import { Clip, Stamp, Tape } from '../components/Scrap';

export const Experience = () => (
  <section id="experience" className="section-container !min-h-0 relative">
    <SectionHeader
      eyebrow="Where I've worked"
      eyebrowClass="bg-sticky-pink text-coffee"
      title="Experience"
      intro="Two very different rooms — a cyber-forensics lab and a client-facing product team — and the same job in both: make the data useful."
    />

    {/* Logo strip */}
    <Reveal className="max-w-4xl mx-auto mb-14 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
      {jobs.map((job, i) => (
        <div key={job.org} className="relative bg-white px-5 py-3 shadow-sticky flex items-center gap-3" style={{ transform: `rotate(${i ? 2 : -2}deg)` }}>
          <Tape kind={i ? 'blue' : 'yellow'} className="-top-2.5 left-1/2 -translate-x-1/2 !w-14 !h-4" rotate={i ? 5 : -4} />
          <img src={job.logo} alt={`${job.org} logo`} className="h-12 w-12 object-contain" loading="lazy" />
          <span className="font-sans text-sm leading-tight text-coffee">
            <b className="block">{job.org.split(',')[0].split(' — ')[0].replace(' Pvt. Ltd.', '')}</b>
            <span className="text-coffee/80 text-xs">{job.org.includes('Delhi Police') ? 'IFSO · Delhi Police' : 'Clients: BNF · Mankind · Mars Wrigley'}</span>
          </span>
        </div>
      ))}
    </Reveal>

    <ol className="relative max-w-4xl mx-auto space-y-14">
      {jobs.map((job, i) => (
        <Reveal as="li" key={job.role} delay={i * 120}>
          <article className="relative paper-lined-margin rounded-md p-5 sm:p-7 pl-12 sm:pl-14 pt-8 shadow-polaroid" style={{ transform: `rotate(${i ? 0.4 : -0.4}deg)` }}>
            <Clip className="absolute -top-5 left-8" />
            {job.current && <Stamp className="absolute right-4 -top-3 bg-cream">Now</Stamp>}

            <header className="flex flex-wrap items-start gap-4 mb-4">
              {job.logo && (
                <div className="flex-none w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full shadow-sticky p-2 flex items-center justify-center">
                  <img src={job.logo} alt="" className="max-w-full max-h-full object-contain" />
                </div>
              )}
              <div className="flex-1 min-w-[12rem]">
                <h3 className="font-marker text-2xl text-coffee leading-tight">{job.role}</h3>
                <p className="font-handwritten text-xl text-terracotta leading-snug">
                  {job.org} · {job.place}
                </p>
                <p className="font-typewriter text-sm text-coffee/80">{job.period}</p>
              </div>
            </header>

            {job.highlights && (
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
                {job.highlights.map((h, k) => (
                  <div
                    key={h.label}
                    className={`${['bg-sticky-yellow', 'bg-sticky-blue', 'bg-sticky-green'][k]} px-2 py-2 text-center shadow-sticky`}
                    style={{ transform: `rotate(${[-1.5, 1, -0.8][k]}deg)` }}
                  >
                    <p className="font-marker text-xl sm:text-2xl text-coffee">{h.value}</p>
                    <p className="font-sans text-[11px] sm:text-xs text-coffee/85 leading-tight">{h.label}</p>
                  </div>
                ))}
              </div>
            )}

            {job.photo && (
              <figure className="float-right ml-5 mb-3 hidden sm:block w-44 bg-white p-2 pb-8 shadow-polaroid relative" style={{ transform: 'rotate(2.5deg)' }}>
                <Tape kind="pink" className="-top-3 left-1/2 -translate-x-1/2 !w-14 !h-4" rotate={-3} />
                <img src={job.photo.src} alt={job.photo.caption} loading="lazy" className="w-full aspect-[3/4] object-cover" />
                <figcaption className="absolute bottom-1.5 inset-x-1 text-center font-handwritten text-sm leading-tight text-coffee/80">{job.photo.caption}</figcaption>
              </figure>
            )}
            <ul className="space-y-2.5 font-sans text-coffee/85 leading-relaxed">
              {job.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span className="text-terracotta mt-1">▸</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            {job.photo && (
              <figure className="sm:hidden mt-5 bg-white p-2 pb-8 shadow-polaroid relative" style={{ transform: 'rotate(-1.5deg)' }}>
                <img src={job.photo.src} alt={job.photo.caption} loading="lazy" className="w-full aspect-[4/3] object-cover object-top" />
                <figcaption className="absolute bottom-1.5 inset-x-1 text-center font-handwritten text-base text-coffee/80">{job.photo.caption}</figcaption>
              </figure>
            )}
            <div className="clear-both" />
          </article>
        </Reveal>
      ))}
    </ol>
  </section>
);
