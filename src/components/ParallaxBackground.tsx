'use client';

// Camadas decorativas que rolam em velocidades diferentes (efeito parallax).
// Posições determinísticas para evitar mismatch de hidratação.

import { useEffect, useState } from 'react';

const FAR_BLOBS = [
  { top: '8%', left: '-12%', size: 340, color: 'rgba(44, 95, 158, 0.05)' },
  { top: '38%', left: '70%', size: 300, color: 'rgba(212, 175, 55, 0.06)' },
  { top: '72%', left: '-8%', size: 280, color: 'rgba(212, 175, 55, 0.05)' },
  { top: '105%', left: '60%', size: 320, color: 'rgba(44, 95, 158, 0.04)' },
];

const NEAR_MARKS = [
  { top: '14%', left: '82%', char: '✝', size: 28, rotate: -12 },
  { top: '30%', left: '6%', char: '🕊', size: 24, rotate: 8 },
  { top: '52%', left: '88%', char: '✦', size: 18, rotate: 0 },
  { top: '66%', left: '10%', char: '✝', size: 22, rotate: 10 },
  { top: '88%', left: '78%', char: '🕊', size: 26, rotate: -6 },
  { top: '112%', left: '14%', char: '✦', size: 16, rotate: 0 },
];

export default function ParallaxBackground() {
  const [y, setY] = useState(0);

  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
      <div style={{ transform: `translateY(${y * -0.12}px)` }} className="absolute inset-0">
        {FAR_BLOBS.map((b, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              top: b.top,
              left: b.left,
              width: b.size,
              height: b.size,
              background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
            }}
          />
        ))}
      </div>
      <div style={{ transform: `translateY(${y * -0.3}px)` }} className="absolute inset-0">
        {NEAR_MARKS.map((m, i) => (
          <span
            key={i}
            className="absolute select-none"
            style={{
              top: m.top,
              left: m.left,
              fontSize: m.size,
              opacity: 0.07,
              transform: `rotate(${m.rotate}deg)`,
            }}
          >
            {m.char}
          </span>
        ))}
      </div>
    </div>
  );
}
