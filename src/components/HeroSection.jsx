import { useEffect, useState } from 'react';

const TARGET_DATE = new Date('2027-01-26T20:00:00+05:30').getTime();

function getTimeLeft() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export default function HeroSection() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const cells = [
    { val: time.days, label: 'Days' },
    { val: time.hours, label: 'Hours' },
    { val: time.mins, label: 'Mins' },
    { val: time.secs, label: 'Secs' },
  ];

  return (
    <main className="invite" id="invite">
      <div className="invite__arch" aria-hidden="true">
        <svg viewBox="0 0 800 130" fill="none" preserveAspectRatio="none">
          <path
            d="M0 130 C140 130, 220 28, 400 10 C580 28, 660 130, 800 130"
            stroke="url(#goldGrad)"
            strokeWidth="2.5"
          />
          <path
            d="M40 130 C170 130, 240 44, 400 26 C560 44, 630 130, 760 130"
            stroke="url(#goldGrad)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle cx="400" cy="10" r="4" fill="#c9963b" fillOpacity="0.8" />
          <defs>
            <linearGradient id="goldGrad" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c9963b" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#c9963b" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#c9963b" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="invite__corner invite__corner--tl" aria-hidden="true" />
      <div className="invite__corner invite__corner--tr" aria-hidden="true" />
      <div className="invite__corner invite__corner--bl" aria-hidden="true" />
      <div className="invite__corner invite__corner--br" aria-hidden="true" />

      <div className="invite__inner">
        <div className="invite__stack">
          <div className="reveal" style={{ animationDelay: '.05s' }}>
            <div className="sacred-header">
              <span className="sacred-header__ikonkar" lang="pa">&#x0A74;</span>
              <p className="sacred-header__satgur" lang="pa">
                &#x0A38;&#x0A24;&#x0A3F;&#x0A17;&#x0A41;&#x0A30; &#x0A2A;&#x0A4D;&#x0A30;&#x0A38;&#x0A3E;&#x0A26;&#x0A3F; &#x0965;
              </p>
              <p className="sacred-header__waheguru" lang="pa">
                &#x0A35;&#x0A3E;&#x0A39;&#x0A3F;&#x0A17;&#x0A41;&#x0A30;&#x0A42; &#x0A1C;&#x0A40; &#x0A26;&#x0A40; &#x0A05;&#x0A2A;&#x0A3E;&#x0A30; &#x0A15;&#x0A3F;&#x0A30;&#x0A2A;&#x0A3E; &#x0A28;&#x0A3E;&#x0A32;
              </p>
              <p className="sacred-header__english">With the divine blessings of Waheguru Ji</p>
            </div>
          </div>

          <div className="reveal" style={{ animationDelay: '.12s' }}>
            <p className="eyebrow">Wedding Invitation</p>
            <p className="parents parents--small">
              [Mahendra Singh Arora &amp; Harjit Kaur Arora
              <br />
              <span>(Late. Mangalsingh Arora &amp; Sheela Devi Arora)</span>]
            </p>
          </div>

          <div className="reveal" style={{ animationDelay: '.18s' }}>
            <h1 className="name">Jaspreet Kaur Arora</h1>
          </div>

          <div className="reveal" style={{ animationDelay: '.24s' }}>
            <div className="ampersand">&amp;</div>
          </div>

          <div className="reveal" style={{ animationDelay: '.30s' }}>
            <h1 className="name">Deepak Chandravanshi</h1>
            <p className="parents">
              (S/o Sarvicesingh Chandravanshi &amp; Sunita S Chandravanshi)
            </p>
          </div>

          <div className="reveal" style={{ animationDelay: '.36s' }}>
            <div className="hashtag-pill">#DeepInLoveWithJas</div>
          </div>

          <div className="reveal" style={{ animationDelay: '.42s' }}>
            <div className="divider">
              <span className="divider__motif" aria-hidden="true">&#10022;</span>
            </div>
          </div>

          <div className="reveal" style={{ animationDelay: '.48s' }}>
            <p className="knot">
              Are tying the knot on <span>26th January 2027</span>
            </p>
          </div>

          <div className="reveal" style={{ animationDelay: '.54s' }}>
            <div className="countdown">
              {cells.map((c) => (
                <div className="countdown__cell" key={c.label}>
                  <span className="countdown__num">
                    {c.val < 10 ? `0${c.val}` : c.val}
                  </span>
                  <span className="countdown__label">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="invite__scroll" aria-hidden="true">
          <span className="invite__scroll-text">Scroll Down</span>
          <span className="invite__scroll-arrow">&#8595;</span>
        </div>
      </div>
    </main>
  );
}

