import { useState } from 'react';

export default function RsvpSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="rsvp" id="rsvp">
      <div className="rsvp__inner">
        <p className="eyebrow eyebrow--wide">Be our guest</p>
        <h2 className="section-title">Kindly Respond</h2>
        <p className="rsvp__lede">
          Your presence &amp; blessings mean the world to us. Let us know if you&rsquo;ll be celebrating with us.
        </p>

        <div className="rsvp__card">
          <div className="rsvp__card-head">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>Jaspreet &amp; Deepak</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          <div className="rsvp__form">
            {!submitted ? (
              <form className="rsvp__fields" onSubmit={handleSubmit}>
                <label className="rsvp__field">
                  <span>Your name</span>
                  <input
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </label>

                <label className="rsvp__field">
                  <span>Phone number</span>
                  <input
                    type="tel"
                    placeholder="+91 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </label>

                <div className="rsvp__field">
                  <span>Will you attend?</span>
                  <div className="rsvp__choice">
                    <button
                      type="button"
                      className="rsvp__pick"
                      aria-pressed={attending}
                      onClick={() => setAttending(true)}
                    >
                      Joyfully yes
                    </button>
                    <button
                      type="button"
                      className="rsvp__pick"
                      aria-pressed={!attending}
                      onClick={() => setAttending(false)}
                    >
                      Regretfully no
                    </button>
                  </div>
                </div>

                {attending && (
                  <label className="rsvp__field">
                    <span>Number of guests</span>
                    <input
                      type="number"
                      min="1"
                      max="15"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                    />
                  </label>
                )}

                <label className="rsvp__field">
                  <span>Blessings &amp; wishes for the couple</span>
                  <textarea
                    rows={2}
                    placeholder="Your blessings & wishes..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <button className="rsvp__send" type="submit">
                  Send RSVP
                </button>
              </form>
            ) : attending ? (
              <div className="rsvp__thanks">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <h3>Waheguru Ji Bless You, {name.trim() || 'friend'}!</h3>
                <p>Your RSVP has been recorded. We cannot wait to celebrate with you in Ahmedabad.</p>
                <button className="rsvp__again" type="button" onClick={() => setSubmitted(false)}>
                  Send another response
                </button>
              </div>
            ) : (
              <div className="rsvp__thanks">
                <h3>You will be missed, {name.trim() || 'friend'}</h3>
                <p>If your plans ever change, your seat will always be waiting for you.</p>
                <button className="rsvp__again" type="button" onClick={() => setSubmitted(false)}>
                  Change my answer
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

