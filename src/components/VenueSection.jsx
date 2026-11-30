export default function VenueSection() {
  return (
    <section className="venue">
      <img
        className="venue__bg"
        src="/images/sikh-wedding-celebration.jpg"
        loading="lazy"
        decoding="async"
        alt="Grand Sikh wedding venue decor"
      />
      <div className="venue__scrim" />

      <div className="venue__inner">
        <p className="eyebrow eyebrow--wide">The venues</p>
        <h2 className="venue__title">
          We are waiting for you at
          <br />
          ONGC Community Hall, Chandkheda
        </h2>

        <div className="venue__cards">
          <div className="venue__card">
            <p className="venue__card-tag">25th &amp; 26th Jan (Haldi, Jaggo &amp; Ghadoli)</p>
            <h3>Our Home</h3>
            <p>50 Adarsh Nagar Society, D&rsquo;Cabin, Sabarmati, Ahmedabad</p>
            <a
              className="venue__mini-link"
              href="https://www.google.com/maps/search/?api=1&query=50+Adarsh+Nagar+Society+D+Cabin+Sabarmati+Ahmedabad"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Home Map &rarr;
            </a>
          </div>
          <div className="venue__card venue__card--primary">
            <p className="venue__card-tag">26th Jan, 8:00 PM (Barat Aagman, Shadi &amp; Reception)</p>
            <h3>ONGC Community Hall</h3>
            <p>Opp. Avani Bhawan, ONGC Colony, Chandkheda, Ahmedabad, Gujarat - 380005</p>
          </div>
        </div>

        <div className="venue__map">
          <iframe
            title="Map showing ONGC Community Hall, Chandkheda, Ahmedabad"
            loading="lazy"
            src="https://maps.google.com/maps?q=ONGC+Community+Hall+Chandkheda+Ahmedabad+380005&t=&z=15&ie=UTF8&iwloc=&output=embed"
          />
        </div>

        <a
          className="directions"
          href="https://www.google.com/maps/search/?api=1&query=ONGC+Community+Hall+Opp+Avani+Bhawan+ONGC+Colony+Chandkheda+Ahmedabad+380005"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5L21 16Z" />
          </svg>
          Get Reception Directions
        </a>
      </div>
    </section>
  );
}

