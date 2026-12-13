import { Reveal, SectionHeader } from '../components/Reveal';
import { SongPlayer } from '../components/SongPlayer';

export const SongSection = () => (
  <section id="song" className="section-container !min-h-0 relative">
    <SectionHeader
      eyebrow="Beyond the résumé · A song"
      eyebrowClass="bg-sticky-pink text-coffee"
      title="Beyond the Numbers"
      intro="My story, set to music — a song about curiosity, courage and still becoming. Press play and keep scrolling; it follows you around the site."
    />
    <Reveal className="max-w-3xl mx-auto">
      <SongPlayer />
    </Reveal>
  </section>
);
