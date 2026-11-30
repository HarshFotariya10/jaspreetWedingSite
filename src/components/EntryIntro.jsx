import { useEffect, useRef, useState } from 'react';

export default function EntryIntro({ onStart, onComplete }) {
  const [stage, setStage] = useState('cover'); // 'cover' | 'playing' | 'finale' | 'fading' | 'done'
  const [videoSrc, setVideoSrc] = useState(() =>
    typeof window !== 'undefined' && window.innerHeight > window.innerWidth
      ? '/video/intro-video-mobile.mp4'
      : '/video/intro-video.mp4'
  );
  const videoRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (stage === 'done') {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [stage]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function startVideo() {
    setStage('playing');
    if (onStart) onStart();
    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      vid.playbackRate = 0.85;
      vid.currentTime = 0;
      vid.play().catch(() => {});
    }
  }

  function handleVideoEnd() {
    if (stage !== 'playing') return;
    setStage('finale');
    timerRef.current = setTimeout(() => {
      finishVideo();
    }, 2600);
  }

  function finishVideo() {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (stage === 'fading' || stage === 'done') return;
    setStage('fading');
    setTimeout(() => {
      setStage('done');
      if (onComplete) onComplete();
    }, 850);
  }

  if (stage === 'done') return null;

  return (
    <div className={`entry-overlay${stage === 'fading' ? ' is-fading' : ''}`}>
      {/* Full-screen AI walking video at 0.85x graceful pace */}
      <div className={`entry-video-stage${stage === 'playing' ? ' is-visible' : ''}`}>
        <video
          ref={videoRef}
          className="entry-overlay__video"
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          onError={() => {
            if (videoSrc !== '/video/intro-video.mp4') {
              setVideoSrc('/video/intro-video.mp4');
            }
          }}
          onEnded={handleVideoEnd}
        />
      </div>

      {/* Post-walk Golden Temple finale photo before fading to the invitation */}
      <div className={`entry-finale${stage === 'finale' || stage === 'fading' ? ' is-visible' : ''}`}>
        <img
          className="entry-finale__img"
          src="/images/intro-scene-2.jpg"
          alt="Jaspreet and Deepak at the floral mandap"
        />
        <div className="entry-finale__scrim" />
        <div className="entry-finale__caption">
          <p className="entry-finale__eyebrow">With Blessings of Waheguru Ji</p>
          <h2 className="entry-finale__names">Jaspreet &amp; Deepak</h2>
          <p className="entry-finale__date">25th &amp; 26th January 2027 &bull; #DeepInLoveWithJas</p>
        </div>
      </div>

      {/* Clean cover screen with "You are invited" CTA */}
      {stage === 'cover' && (
        <div className="entry-cover">
          <img
            className="entry-cover__bg"
            src="/images/golden-temple-door.jpg"
            alt="Golden Temple wedding entrance"
          />
          <div className="entry-cover__scrim" />
          <div className="entry-cover__header">
            <p className="entry-cover__ikonkar" lang="pa">&#x0A74;</p>
            <p className="entry-cover__gurmukhi" lang="pa">
              &#x0A38;&#x0A24;&#x0A3F;&#x0A17;&#x0A41;&#x0A30; &#x0A2A;&#x0A4D;&#x0A30;&#x0A38;&#x0A3E;&#x0A26;&#x0A3F; &#x0965;
            </p>
            <p className="entry-cover__couple">Jaspreet &amp; Deepak</p>
            <p className="entry-cover__tag">#DeepInLoveWithJas</p>
          </div>
          <button
            className="entry-cover__btn"
            type="button"
            onClick={startVideo}
          >
            <span>You are invited</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>
      )}

      {(stage === 'playing' || stage === 'finale') && (
        <button
          className="entry-overlay__skip"
          type="button"
          onClick={finishVideo}
        >
          Skip &rsaquo;
        </button>
      )}
    </div>
  );
}
