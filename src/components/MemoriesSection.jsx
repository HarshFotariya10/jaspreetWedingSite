import { useEffect, useRef, useState } from 'react';

const MEMORIES = [
  {
    src: '/media/gallery-1.jpg',
    alt: 'Jaspreet and Deepak memory 1',
    caption: 'Forever Begins \u2022 #DeepInLoveWithJas',
  },
  {
    src: '/media/gallery-2.jpg',
    alt: 'Jaspreet and Deepak memory 2',
    caption: 'Together Always \u2022 26th Jan 2027',
  },
  {
    src: '/media/gallery-3.jpg',
    alt: 'Jaspreet and Deepak memory 3',
    caption: 'With Blessings of Waheguru Ji',
  },
  {
    src: '/media/gallery-4.jpg',
    alt: 'Jaspreet and Deepak memory 4',
    caption: 'Jaspreet & Deepak \u2022 Ahmedabad',
  },
  {
    src: '/images/golden-temple-twilight.jpg',
    alt: 'Sri Harmandir Sahib Golden Temple at twilight',
    caption: 'Sri Harmandir Sahib \u2022 Golden Blessings',
  },
];

export default function MemoriesSection() {
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);
  const touchStartX = useRef(0);

  const total = MEMORIES.length;

  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) {
        setActive((prev) => (prev + 1) % total);
      }
    }, 3600);
    return () => clearInterval(id);
  }, [total]);

  function getOffset(index) {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  }

  function handleTouchStart(e) {
    pausedRef.current = true;
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e) {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -40) setActive((prev) => (prev + 1) % total);
    else if (dx > 40) setActive((prev) => (prev - 1 + total) % total);
    setTimeout(() => {
      pausedRef.current = false;
    }, 4000);
  }

  return (
    <section className="memories">
      <div className="section-head">
        <p className="eyebrow eyebrow--wide">Sacred moments</p>
        <h2 className="section-title">Jaspreet &amp; Deepak</h2>
      </div>

      <div
        className="coverflow"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="coverflow__stage">
          {MEMORIES.map((item, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isHidden = abs > 2;
            const cls =
              offset === 0
                ? 'is-center'
                : offset === -1
                ? 'is-left'
                : offset === 1
                ? 'is-right'
                : offset < -1
                ? 'is-far-left'
                : 'is-far-right';

            return (
              <div
                key={item.src}
                className={`coverflow__card ${cls}${isHidden ? ' is-hidden' : ''}`}
                onClick={() => setActive(idx)}
                role="button"
                tabIndex={0}
                aria-label={item.alt}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActive(idx);
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
                <span className="coverflow__caption">{item.caption}</span>
              </div>
            );
          })}
        </div>

        <div className="coverflow__dots" aria-label="Slide pagination">
          {MEMORIES.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              className={`coverflow__dot${idx === active ? ' is-active' : ''}`}
              onClick={() => setActive(idx)}
              aria-label={`View photo ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
