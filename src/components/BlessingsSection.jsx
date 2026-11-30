export default function BlessingsSection() {
  return (
    <section className="blessings">
      <div className="blessings__inner">
        <p className="eyebrow eyebrow--wide">With love &amp; warmth</p>
        <h2 className="section-title">Best Wishes From</h2>

        <div className="blessings__grid">
          <div className="blessings__card">
            <span className="blessings__ornament" aria-hidden="true">&#10022;</span>
            <h3>Nanke</h3>
            <p>Maternal Side</p>
          </div>
          <div className="blessings__card">
            <span className="blessings__ornament" aria-hidden="true">&#10022;</span>
            <h3>Dadke</h3>
            <p>Paternal Side</p>
          </div>
        </div>

        <p className="blessings__tag">#DeepInLoveWithJas</p>
      </div>
    </section>
  );
}

