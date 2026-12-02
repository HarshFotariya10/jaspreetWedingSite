const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=Jaspreet+Kaur+Arora+%26+Deepak+Chandravanshi+Wedding' +
  '&dates=20270125T043000Z/20270126T180000Z' +
  '&details=With+the+divine+blessings+of+Waheguru+Ji.+%23DeepInLoveWithJas' +
  '&location=ONGC+Community+Hall,+Chandkheda,+Ahmedabad,+Gujarat+380005';

export default function SaveDateSection() {
  return (
    <section className="save-date">
      <img
        className="save-date__bg"
        src="/images/golden-temple-twilight.jpg"
        loading="lazy"
        decoding="async"
        alt="Golden Temple Sri Harmandir Sahib illuminated at twilight"
      />
      <div className="save-date__scrim" />

      <div className="save-date__inner">
        <p className="save-date__eyebrow">Save the date</p>
        <h2 className="save-date__names">Jaspreet &amp; Deepak</h2>

        <div className="airy-date-card">
          <div className="airy-date-card__ornament" aria-hidden="true">
            &#10022; &bull; &#9829; &bull; &#10022;
          </div>
          <p className="airy-date-card__month">January 2027</p>
          <div className="airy-date-card__dates">
            <div className="airy-date-card__pill">
              <span className="airy-date-card__num">25</span>
              <span className="airy-date-card__label">Haldi &amp; Jaggo</span>
            </div>
            <div className="airy-date-card__divider" aria-hidden="true">&amp;</div>
            <div className="airy-date-card__pill is-main">
              <span className="airy-date-card__num">26</span>
              <span className="airy-date-card__label">Shadi &amp; Reception</span>
            </div>
          </div>
          <p className="airy-date-card__place">
            Sri Harmandir Sahib Blessings &bull; Ahmedabad
          </p>
        </div>

        <a
          className="cal-btn"
          href={GOOGLE_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          Add to Google Calendar
        </a>
      </div>
    </section>
  );
}
