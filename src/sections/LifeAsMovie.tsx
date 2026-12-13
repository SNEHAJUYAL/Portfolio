import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VoiceNarrator } from '../components/VoiceNarrator';
import { Film, Users, Home, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const movieNarration = "If my life were a film, these would be the scenes I'd never skip. Not perfect. Not planned. But real. And somewhere in between all of this — I was also building things.";

interface LifeScene {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  rotation: number;
  color: string;
}

const lifeScenes: LifeScene[] = [
  {
    id: 'college',
    title: 'College Life',
    description: 'The corridors where dreams took shape',
    image: '/images/life-college.jpg',
    icon: <Film className="w-5 h-5" />,
    rotation: -4,
    color: 'bg-sticky-yellow'
  },
  {
    id: 'hostel',
    title: 'Hostel Stories',
    description: 'Late-night talks and endless chai',
    image: '/images/life-hostel.jpg',
    icon: <Home className="w-5 h-5" />,
    rotation: 3,
    color: 'bg-sticky-blue'
  },
  {
    id: 'friends',
    title: 'Friends & Memories',
    description: 'The family we choose',
    image: '/images/life-friends.jpg',
    icon: <Users className="w-5 h-5" />,
    rotation: -2,
    color: 'bg-sticky-pink'
  }
];

export const LifeAsMovie = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.scene-card');
      if (cards) {
        gsap.fromTo(cards,
          { opacity: 0, y: 80, scale: 0.9, rotation: 0 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: (i) => lifeScenes[i]?.rotation || 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="life-movie"
      className="section-container relative overflow-hidden"
    >
      {/* Section Header */}
      <div ref={titleRef} className="text-center mb-16">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Film className="w-6 h-6 text-terracotta" />
          <span className="text-sm font-body text-terracotta uppercase tracking-wider">
            Scene Selection
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-marker text-coffee mb-4">
          Life as a Movie
        </h2>
        <p className="text-lg font-body text-coffee/85 max-w-2xl mx-auto">
          If my life were a film, these would be the scenes I'd never skip.
          <br />
          <span className="text-terracotta font-handwritten text-xl">Not perfect. Not planned. But real.</span>
        </p>
        
        <div className="mt-6 flex justify-center">
          <VoiceNarrator text={movieNarration} />
        </div>
      </div>

      {/* Scene Cards */}
      <div 
        ref={cardsRef}
        className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4"
      >
        {lifeScenes.map((scene) => (
          <div
            key={scene.id}
            className="scene-card relative group"
            style={{ transform: `rotate(${scene.rotation}deg)` }}
          >
            {/* Polaroid frame */}
            <div className="polaroid bg-white p-3 pb-16 shadow-polaroid transition-all duration-500 group-hover:shadow-lifted group-hover:rotate-0 group-hover:scale-105">
              {/* Image */}
              <div className="relative overflow-hidden rounded-sm aspect-[4/3]">
                <img
                  src={scene.image}
                  alt={scene.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-coffee/0 group-hover:bg-coffee/20 transition-colors duration-300" />
              </div>
              
              {/* Caption area */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${scene.color} mb-2`}>
                  {scene.icon}
                  <span className="text-xs font-body text-coffee/80">{scene.title}</span>
                </div>
                <p className="font-handwritten text-coffee/85 text-sm">
                  {scene.description}
                </p>
              </div>
            </div>

            {/* Decorative tape */}
            <div 
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-6 bg-terracotta/20"
              style={{ transform: `translateX(-50%) rotate(${-scene.rotation}deg)` }}
            />
          </div>
        ))}
      </div>

      {/* Connecting thread decoration */}
      <svg 
        className="absolute top-1/2 left-0 w-full h-4 -z-10 opacity-20"
        viewBox="0 0 1200 20"
        preserveAspectRatio="none"
      >
        <path
          d="M0,10 Q300,0 600,10 T1200,10"
          fill="none"
          stroke="#D97B6C"
          strokeWidth="2"
          strokeDasharray="8,4"
        />
      </svg>

      {/* Bottom quote */}
      <div className="text-center mt-16 px-4">
        <div className="inline-flex items-center gap-2 text-coffee/80">
          <Sparkles className="w-4 h-4 text-sage-ink" />
          <span className="font-handwritten text-lg">
            And somewhere in between all of this — <span className="text-terracotta">I was also building things.</span>
          </span>
          <Sparkles className="w-4 h-4 text-sage-ink" />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-10 left-10 w-12 h-12 opacity-30">
        <svg viewBox="0 0 100 100" className="w-full h-full text-sage-ink animate-float">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    </section>
  );
};
