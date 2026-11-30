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
  return (
    <section className="memories">
      <div className="section-head">
        <p className="eyebrow eyebrow--wide">Sacred moments</p>
        <h2 className="section-title">Jaspreet &amp; Deepak</h2>
      </div>

      <div className="memories__track">
        {MEMORIES.map((item) => (
          <div className="memories__item" key={item.src}>
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              draggable="false"
            />
            <span className="memories__caption">{item.caption}</span>
          </div>
        ))}
      </div>

      <p className="memories__hint">Swipe to explore</p>
    </section>
  );
}

