import { useEffect, useRef } from 'react';

const EVENTS = [
  {
    id: 'haldi',
    badge: 'Day 1 \u2022 Morning',
    icon: '\u273F',
    name: 'Haldi',
    date: '25th January 2027',
    time: '10:00 AM',
    note: 'Turmeric, blessings & morning sunshine',
    place: "At Home: 50 Adarsh Nagar Society, D'Cabin, Sabarmati, Ahmedabad",
  },
  {
    id: 'jaggo',
    badge: 'Day 1 \u2022 Night',
    icon: '\u266B',
    name: 'Jaggo Night (DJ)',
    date: '25th January 2027',
    time: '8:00 PM onwards',
    note: 'Lights, dhol, music & dance',
    place: "At Home: 50 Adarsh Nagar Society, D'Cabin, Sabarmati, Ahmedabad",
  },
  {
    id: 'ghadoli',
    badge: 'Day 2 \u2022 Morning',
    icon: '\u2698',
    name: 'Ghadoli',
    date: '26th January 2027',
    time: '10:00 AM',
    note: 'Sacred pre-wedding ritual',
    place: "At Home: 50 Adarsh Nagar Society, D'Cabin, Sabarmati, Ahmedabad",
  },
  {
    id: 'reception',
    badge: 'Day 2 \u2022 Evening',
    icon: '\u2726',
    name: 'Reception & Shadi',
    date: '26th January 2027',
    time: '8:00 PM onwards',
    note: 'Barat Aagman, Shadi & Grand Reception',
    place: 'ONGC Community Hall, Opp. Avani Bhawan, ONGC Colony, Chandkheda, Ahmedabad, Gujarat - 380005',
  },
];

export default function FunctionsSection() {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const id = setInterval(() => {
      if (pausedRef.current) return;
      const firstCard = track.firstElementChild;
      const step = firstCard ? firstCard.offsetWidth + 18 : 310;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 12;
      if (atEnd) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 3800);

    return () => clearInterval(id);
  }, []);

  function scrollBy(delta) {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: delta, behavior: 'smooth' });
    }
  }

  return (
    <section className="functions">
      <div className="section-head">
        <p className="eyebrow eyebrow--wide">The celebrations</p>
        <h2 className="section-title">Our Wedding Functions</h2>
      </div>

      <div className="functions__viewport">
        <div
          className="functions__track"
          ref={trackRef}
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
          onTouchStart={() => { pausedRef.current = true; }}
          onTouchEnd={() => { setTimeout(() => { pausedRef.current = false; }, 4000); }}
        >
          {EVENTS.map((ev) => (
            <figure className="function" key={ev.id}>
              <div className={`function__frame function__frame--${ev.id}`}>
                <div className="function__badge">{ev.badge}</div>
                <div className="function__icon" aria-hidden="true">{ev.icon}</div>
                <figcaption>
                  <p className="function__name">{ev.name}</p>
                  <p className="function__when">
                    {ev.date}
                    <br />
                    {ev.time}
                  </p>
                  <p className="function__note">{ev.note}</p>
                  <p className="function__place">{ev.place}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        <button
          className="functions__arrow functions__arrow--left"
          type="button"
          onClick={() => scrollBy(-320)}
          aria-label="Scroll left"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          className="functions__arrow functions__arrow--right"
          type="button"
          onClick={() => scrollBy(320)}
          aria-label="Scroll right"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>

      <p className="functions__hint">Swipe or scroll sideways to see all celebrations</p>
    </section>
  );
}

