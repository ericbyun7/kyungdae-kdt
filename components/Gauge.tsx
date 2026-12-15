"use client";

import { useEffect, useState } from "react";

// Semicircle gauge: score 0 = needle far left (red), 50 = up, 100 = far right.
function scoreToAngle(score: number) {
  return -90 + Math.max(0, Math.min(100, score)) * 1.8;
}

export default function Gauge({
  score,
  animate = false,
  title,
  caption,
  stamp,
}: {
  score: number;
  animate?: boolean;
  title: string;
  caption: string;
  stamp?: string;
}) {
  const target = scoreToAngle(score);
  const [angle, setAngle] = useState(animate ? -90 : target);

  useEffect(() => {
    if (!animate) {
      setAngle(target);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAngle(target);
      return;
    }
    // Start from the left stop, then sweep to the score on the next frame
    // so the CSS transition (with a slight overshoot) actually runs.
    setAngle(-90);
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setAngle(target));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [animate, target]);

  return (
    <div className="gauge" role="img" aria-label={`${title}. ${caption}`}>
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <path d="M30 170 A130 130 0 0 1 290 170" fill="none" stroke="#3a3f47" strokeWidth="26" />
        <path d="M30 170 A130 130 0 0 1 105 62" fill="none" stroke="#d93a2b" strokeWidth="26" />
        <path d="M105 62 A130 130 0 0 1 215 62" fill="none" stroke="var(--caution)" strokeWidth="26" />
        <path d="M215 62 A130 130 0 0 1 290 170" fill="none" stroke="#3fae5a" strokeWidth="26" />
        <text className="zone-label" x="52" y="120">⛔ 위험</text>
        <text className="zone-label" x="138" y="34">⚠ 주의</text>
        <text className="zone-label" x="232" y="120">✓ 양호</text>
        <line
          className="needle"
          x1="160"
          y1="170"
          x2="160"
          y2="58"
          stroke="#f2f3f5"
          strokeWidth="7"
          strokeLinecap="round"
          style={{ transform: `rotate(${angle}deg)` }}
        />
        <circle cx="160" cy="170" r="14" fill="#f2f3f5" />
      </svg>
      <div className="gauge-label" aria-hidden="true">
        <strong>{title}</strong>
        <span>{caption}</span>
      </div>
      {stamp && <span className="hero-stamp" aria-hidden="true">{stamp}</span>}
    </div>
  );
}
