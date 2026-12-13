import { Github, Lightbulb, Wrench, AlertCircle, TrendingUp, ExternalLink } from 'lucide-react';
import { Reveal, SectionHeader } from '../components/Reveal';
import { ProjectVisual } from '../components/ProjectVisual';
import { VoiceNarrator } from '../components/VoiceNarrator';
import { projects, type Project } from '../data/profile';
import { Doodle, Stamp, Tape } from '../components/Scrap';

// In-page anchors scroll smoothly; everything else opens in a new tab.
const linkProps = (href: string) =>
  href.startsWith('#')
    ? {
        onClick: (e: React.MouseEvent) => {
          e.preventDefault();
          document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
        },
      }
    : { target: '_blank', rel: 'noopener noreferrer' };

// The whole project visual is clickable: live dashboard first, else the repo.
const ProjectLink = ({ project, children }: { project: Project; children: React.ReactNode }) => {
  const href = project.live?.href ?? project.github;
  if (!href) return <div>{children}</div>;
  return (
    <a href={href} {...linkProps(href)} className="group block">
      {children}
    </a>
  );
};

const narrationFor = (p: Project) =>
  `${p.title}. ${p.tagline} The problem: ${p.problem} What I learned: ${p.learned}`;

const ProjectChapter = ({ project, flip }: { project: Project; flip: boolean }) => (
  <article id={`project-${project.id}`} className="scroll-mt-24">
    <Reveal className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-start ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      {/* Visual side */}
      <div className="lg:sticky lg:top-28">
        <div className="relative">
          <Tape kind={flip ? 'blue' : 'yellow'} className="-top-3 left-8" rotate={-5} />
          <Tape kind="kraft" className="-bottom-2 right-6 !w-16" rotate={8} />
          <Stamp className="absolute -top-3 right-4 z-10 bg-cream">Case {project.number}</Stamp>
          <ProjectLink project={project}>
            <div className="bg-white p-4 pb-6 rounded-md shadow-polaroid transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-lifted" style={{ transform: `rotate(${flip ? 1.5 : -1.5}deg)` }}>
              <div className="relative aspect-[16/10] bg-paper-light rounded-sm overflow-hidden">
                <ProjectVisual id={project.id} />
                {(project.live || project.github) && (
                  <span className="absolute bottom-2 right-2 px-3 py-1 rounded-full bg-coffee/85 text-cream text-xs font-sans opacity-0 group-hover:opacity-100 transition-opacity">
                    {project.live ? `${project.live.label} →` : 'Open repo →'}
                  </span>
                )}
              </div>
              <p className="mt-3 text-center font-handwritten text-xl text-coffee/85">{project.tagline}</p>
            </div>
          </ProjectLink>
        </div>

        <div className="relative grid grid-cols-3 gap-3 mt-8">
          <span className="absolute -top-7 left-1 font-handwritten text-lg text-terracotta -rotate-3">the results ↓</span>
          {project.results.map((r) => (
            <div key={r.label} className={`${project.accent} rounded-lg p-3 text-center shadow-sticky`}>
              <p className="font-marker text-2xl text-coffee">{r.value}</p>
              <p className="text-xs font-sans text-coffee/85 mt-1">{r.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Story side */}
      <div>
        <div className="flex items-baseline gap-4 mb-2">
          <span aria-hidden className="font-marker text-6xl text-terracotta/80 leading-none">{project.number}</span>
          <span className="font-typewriter text-xs uppercase tracking-widest text-coffee/80">{project.domain}</span>
        </div>
        <h3 className="text-3xl md:text-4xl font-marker text-coffee mb-6">{project.title}</h3>

        <div className="space-y-6 font-sans text-coffee/85 leading-relaxed">
          <div>
            <h4 className="flex items-center gap-2 font-typewriter text-sm uppercase tracking-wider text-terracotta mb-2">
              <AlertCircle className="w-4 h-4" /> The problem
            </h4>
            <p>{project.problem}</p>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-typewriter text-sm uppercase tracking-wider text-sage-ink mb-2">
              <Wrench className="w-4 h-4" /> What I built
            </h4>
            <ol className="space-y-2">
              {project.built.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex-none w-6 h-6 rounded-full bg-sage/25 text-coffee text-xs font-typewriter flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-typewriter text-sm uppercase tracking-wider text-coffee/80 mb-2">
              <TrendingUp className="w-4 h-4" /> Tech stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span key={t} className="px-2.5 py-1 bg-paper-dark/60 rounded text-xs font-typewriter text-coffee/80">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative bg-sticky-yellow p-5 shadow-sticky" style={{ transform: 'rotate(-0.6deg)' }}>
            <Tape kind="pink" className="-top-2.5 left-1/2 -translate-x-1/2 !w-16 !h-4" rotate={3} />
            <Doodle kind="sparkle" className="absolute -right-4 -top-4 w-9 h-9" color="#E8B84A" />
            <h4 className="flex items-center gap-2 font-handwritten text-2xl text-coffee mb-1">
              <Lightbulb className="w-5 h-5 text-terracotta" /> What I learned
            </h4>
            <p className="font-sans text-coffee/85">{project.learned}</p>
          </div>

          <p className="text-sm italic text-coffee/80">
            <span className="font-semibold not-italic text-coffee/80">Why it matters for your team: </span>
            {project.whyItMatters}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.privateNote && (
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-paper-dark/60 text-coffee/80 text-sm font-sans">
                🔒 {project.privateNote}
              </span>
            )}
            {project.live && (
              <a
                href={project.live.href}
                {...linkProps(project.live.href)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta text-white text-sm font-sans hover:bg-terracotta/90"
              >
                <ExternalLink className="w-4 h-4" /> {project.live.label}
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coffee text-cream text-sm font-sans hover:bg-coffee/85"
              >
                <Github className="w-4 h-4" /> View on GitHub
              </a>
            )}
            <VoiceNarrator text={narrationFor(project)} />
          </div>
        </div>
      </div>
    </Reveal>
  </article>
);

export const Projects = () => (
  <section id="projects" className="section-container relative">
    <SectionHeader
      eyebrow="Featured work · 3 case studies"
      eyebrowClass="bg-sage/25 text-coffee"
      title="Projects, one story at a time"
      intro="Each project below is told the way I'd explain it in an interview: the problem, what I actually built, the numbers, and what it taught me."
    />

    {/* Quick jump chips */}
    <nav aria-label="Jump to project" className="flex flex-wrap justify-center gap-3 mb-16">
      {projects.map((p) => (
        <a
          key={p.id}
          href={`#project-${p.id}`}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(`project-${p.id}`)?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`sticker ${p.accent} text-coffee`}
        >
          {p.number} · {p.title}
        </a>
      ))}
    </nav>

    <div className="max-w-6xl 2xl:max-w-7xl mx-auto space-y-20 lg:space-y-28">
      {projects.map((p, i) => (
        <ProjectChapter key={p.id} project={p} flip={i % 2 === 1} />
      ))}
    </div>
  </section>
);
