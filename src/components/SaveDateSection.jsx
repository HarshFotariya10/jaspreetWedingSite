import { useEffect, useRef, useState } from 'react';

const PETALS = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${(i * 5 + 3) % 98}%`,
  duration: `${3 + (i % 4) * 0.8}s`,
  delay: `${(i % 5) * 0.3}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (25 + (i % 3) * 20)}px`,
}));

export default function SaveDateSection() {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const [petalsActive, setPetalsActive] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Rich brushed metallic gold foil with subtle sparkle specks
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#a87420');
    grad.addColorStop(0.28, '#e9c76b');
    grad.addColorStop(0.52, '#fff0b8');
    grad.addColorStop(0.75, '#cfa03c');
    grad.addColorStop(1, '#9b691a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic diagonal sheen lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let x = -h; x < w + h; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
    }

    // Inner delicate border
    ctx.strokeStyle = 'rgba(92, 18, 27, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Clean prompt without spoiling the date before scratching
    ctx.fillStyle = 'rgba(72, 14, 21, 0.85)';
    ctx.font = '600 15px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH TO REVEAL', w / 2, h / 2 - 2);
    ctx.font = 'italic 14px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Save Our Special Day', w / 2, h / 2 + 20);
  }, []);

  function scratchAt(e) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  function checkReveal() {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 16) {
      total++;
      if (data[i] < 128) cleared++;
    }
    if (cleared / total > 0.36) setRevealed(true);
  }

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

      {petalsActive && (
        <div className="petals" aria-hidden="true">
          {PETALS.map((p) => (
            <span
              key={p.id}
              className="petal"
              style={{
                left: p.left,
                animationDuration: p.duration,
                animationDelay: p.delay,
                '--drift': p.drift,
              }}
            />
          ))}
        </div>
      )}

      <div className="save-date__inner">
        <p className="save-date__eyebrow">Save the date</p>
        <h2 className="save-date__names">Jaspreet &amp; Deepak</h2>

        <div className={`scratch${revealed ? ' is-revealed' : ''}`}>
          <div className="scratch__reveal">
            <p className="scratch__label">Shubh Vivah</p>
            <p className="scratch__date">26 &bull; 01 &bull; 2027</p>
            <p className="scratch__sub">26th January 2027 &bull; Ahmedabad</p>
            <p className="scratch__tag">#DeepInLoveWithJas</p>
          </div>
          <canvas
            ref={canvasRef}
            className="scratch__canvas"
            width={300}
            height={146}
            onPointerDown={(e) => {
              drawingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              if (!petalsActive) setPetalsActive(true);
              scratchAt(e);
            }}
            onPointerMove={(e) => {
              if (drawingRef.current) scratchAt(e);
            }}
            onPointerUp={() => {
              if (!drawingRef.current) return;
              drawingRef.current = false;
              checkReveal();
            }}
          />
        </div>
      </div>
    </section>
  );
}
