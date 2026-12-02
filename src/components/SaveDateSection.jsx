const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

// January 2027 starts on Friday (4 empty Mon-Thu cells before 1..31)
const CALENDAR_CELLS = [
  null, null, null, null, 1, 2, 3,
  4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17,
  18, 19, 20, 21, 22, 23, 24,
  25, 26, 27, 28, 29, 30, 31,
];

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

        <div className="glass-cal">
          <div className="glass-cal__head">
            <span>January 2027</span>
            <span className="glass-cal__tag">#DeepInLoveWithJas</span>
          </div>

          <div className="glass-cal__grid" role="grid" aria-label="January 2027 calendar">
            {WEEKDAYS.map((day) => (
              <span className="glass-cal__weekday" key={day}>
                {day}
              </span>
            ))}

            {CALENDAR_CELLS.map((num, idx) => {
              if (!num) {
                return <span className="glass-cal__empty" key={`e-${idx}`} />;
              }
              const isHaldi = num === 25;
              const isWedding = num === 26;
              return (
                <span
                  key={num}
                  className={`glass-cal__day${isHaldi ? ' is-celebration' : ''}${
                    isWedding ? ' is-wedding' : ''
                  }`}
                >
                  {isWedding && (
                    <svg className="glass-cal__heart" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  )}
                  <span>{num}</span>
                </span>
              );
            })}
          </div>

          <div className="glass-cal__legend">
            <span>25 Jan &bull; Haldi &amp; Jaggo</span>
            <span>26 Jan &bull; Shadi &amp; Reception</span>
          </div>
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
