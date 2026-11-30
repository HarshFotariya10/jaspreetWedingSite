import { useState } from 'react';

export default function VideoSection() {
  const [hasVideo, setHasVideo] = useState(true);

  return (
    <section className="film-section">
      <div className="section-head">
        <p className="eyebrow eyebrow--wide">Sacred journey</p>
        <h2 className="section-title">Golden Temple Blessings</h2>
      </div>

      <div className="film-card">
        {hasVideo ? (
          <video
            className="film-card__video"
            src="/video/intro-video.mp4"
            controls
            playsInline
            muted
            loop
            poster="/images/walk-scene-1.jpg"
            onLoadedMetadata={(e) => { e.currentTarget.playbackRate = 0.85; }}
            onError={() => setHasVideo(false)}
          />
        ) : (
          <div className="film-card__fallback">
            <img
              className="film-card__img"
              src="/images/walk-scene-1.jpg"
              alt="Jaspreet and Deepak walking toward the Golden Temple"
              loading="lazy"
              decoding="async"
            />
            <div className="film-card__overlay">
              <p className="film-card__badge">Wedding Film</p>
              <p className="film-card__caption">
                Jaspreet &amp; Deepak &bull; Sri Harmandir Sahib
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

