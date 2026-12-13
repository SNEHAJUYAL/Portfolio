import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Doodle } from './Scrap';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'article';
}

// Fades content up once it scrolls into view. Content is visible by default
// if IntersectionObserver is missing, so crawlers and no-JS readers see it.
export const Reveal = ({ children, className = '', delay = 0, as: Tag = 'div' }: RevealProps) => {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Also reveal anything already scrolled past (e.g. after a nav jump).
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${shown ? 'reveal-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

export const SectionHeader = ({
  eyebrow,
  title,
  intro,
  eyebrowClass = 'bg-terracotta/10 text-terracotta',
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  eyebrowClass?: string;
}) => (
  <Reveal className="text-center mb-14 max-w-2xl mx-auto reveal-blur">
    <span className={`block w-fit mx-auto px-4 py-1 rounded-full text-sm font-typewriter mb-4 ${eyebrowClass}`}>
      {eyebrow}
    </span>
    <h2 className="h-section font-marker text-coffee relative inline-block">
      {title}
      <Doodle kind="sparkle" className="absolute -right-9 -top-4 w-8 h-8 hidden sm:block" />
    </h2>
    <Doodle kind="underline" className="block mx-auto w-40 h-5 -mt-1 mb-4" />
    {intro && <p className="text-lg font-sans text-coffee/85 leading-relaxed">{intro}</p>}
  </Reveal>
);
