import { useEffect, useRef, useState } from 'react';
import EntryIntro from './components/EntryIntro';
import FloatingPetals from './components/FloatingPetals';
import HeroSection from './components/HeroSection';
import SaveDateSection from './components/SaveDateSection';
import MemoriesSection from './components/MemoriesSection';
import FunctionsSection from './components/FunctionsSection';
import VenueSection from './components/VenueSection';
import BlessingsSection from './components/BlessingsSection';
import MusicToggle from './components/MusicToggle';

export default function App() {
  const audioRef = useRef(null);
  const [musicPlaying, setMusicPlaying] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll('.save-date, .memories, .functions, .venue, .blessings');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-inview'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function startMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.75;
    audio.play().then(() => setMusicPlaying(true)).catch(() => {});
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      audio.volume = 0.75;
      audio.play().then(() => setMusicPlaying(true)).catch(() => {});
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/audio/wedding-song.mp3" loop preload="auto" />
      <EntryIntro onStart={startMusic} />
      <FloatingPetals />
      <MusicToggle playing={musicPlaying} onToggle={toggleMusic} />
      <HeroSection />
      <SaveDateSection />
      <MemoriesSection />
      <FunctionsSection />
      <VenueSection />
      <BlessingsSection />
      <footer className="design-credit" aria-label="Wedding footer">
        <p className="design-credit__ikonkar" lang="pa">&#x0A74;</p>
        <p>
          Jaspreet Kaur Arora &amp; Deepak Chandravanshi &bull;{' '}
          <strong>#DeepInLoveWithJas</strong>
        </p>
        <p className="design-credit__sub">
          25th &amp; 26th January 2027 &bull; Ahmedabad, Gujarat
        </p>
      </footer>
    </>
  );
}
