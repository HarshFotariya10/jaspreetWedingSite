const PETALS = Array.from({ length: 24 }, (_, i) => {
  const types = ['rose', 'marigold', 'jasmine', 'sparkle'];
  const kind = types[i % types.length];
  return {
    id: i,
    kind,
    left: `${(i * 4.1 + 2) % 97}%`,
    size: kind === 'sparkle' ? 6 + (i % 4) * 2 : 11 + (i % 4) * 3,
    duration: `${9 + (i % 6) * 2.2}s`,
    delay: `${-(i * 1.3) % 14}s`,
    drift: `${(i % 2 === 0 ? 1 : -1) * (30 + (i % 4) * 18)}px`,
  };
});

export default function FloatingPetals() {
  return (
    <div className="global-petals" aria-hidden="true">
      {PETALS.map((p) => (
        <span
          key={p.id}
          className={`g-petal g-petal--${p.kind}`}
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.kind === 'sparkle' ? p.size : p.size * 1.28}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
            '--drift': p.drift,
          }}
        />
      ))}
    </div>
  );
}

