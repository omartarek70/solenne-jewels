'use client';
import { useEffect, useRef, useState } from 'react';

export default function ScrollStory({ layers, labels }) {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const progress = Math.min(1, Math.max(0, -r.top / (total || 1)));
        setP(progress);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);
  const step = labels && labels.length > 1 ? Math.min(labels.length - 1, Math.floor(p * labels.length)) : 0;
  return (
    <section ref={ref} style={{ height: '260vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'relative', width: 'min(80vw, 760px)', aspectRatio: '1', display: 'grid', placeItems: 'center' }}>
          {layers.map((layer, i) => (
            <img
              key={layer}
              src={layer}
              alt=""
              aria-hidden={i > 0 ? 'true' : undefined}
              style={{
                position: i === 0 ? 'relative' : 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                transform: `translateY(${(i - 1) * (p - 0.5) * 90}px) scale(${1 + p * 0.04 * i})`,
                opacity: i === 0 ? 1 : Math.min(1, 0.15 + p * 1.4),
                transition: 'transform .1s linear, opacity .2s linear',
              }}
            />
          ))}
        </div>
        {labels && (
          <div style={{ position: 'absolute', bottom: '8vh', left: 0, right: 0, textAlign: 'center' }}>
            <div className="mono" style={{ color: 'var(--accent)' }}>{labels[step].label}</div>
            <p style={{ marginTop: 10, color: 'var(--muted)', maxWidth: 520, marginInline: 'auto' }}>{labels[step].text}</p>
          </div>
        )}
      </div>
    </section>
  );
}
