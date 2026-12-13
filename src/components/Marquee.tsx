import { marquee } from '../data/profile';

// Kaisei-style ticker band. The list is rendered twice so the CSS loop is seamless.
export const Marquee = () => (
  <div role="marquee" className="bg-terracotta text-cream overflow-hidden whitespace-nowrap py-1.5" aria-label={marquee.join(', ')}>
    <div className="marquee-track inline-flex" aria-hidden>
      {[0, 1].map((k) => (
        <span key={k} className="inline-flex">
          {marquee.map((m) => (
            <span key={m} className="font-typewriter text-xs uppercase tracking-[0.2em] px-5">
              {m} <span className="ml-5 opacity-70">✦</span>
            </span>
          ))}
        </span>
      ))}
    </div>
  </div>
);
