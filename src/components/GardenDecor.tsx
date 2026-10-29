// Small reusable SVG pieces for the garden. Each one can animate on its own.

export function Flower({ x, y, color = "var(--petal-pink)", scale = 1, delay = false }: {
  x: number; y: number; color?: string; scale?: number; delay?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className={`sway ${delay ? "sway-delay" : ""}`}>
        <path d="M0 0 Q4 -30 0 -60" stroke="var(--forest)" strokeWidth="4" fill="none" />
        <path d="M0 -25 Q14 -34 20 -24 Q10 -18 0 -25Z" fill="var(--leaf)" />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy="-72" rx="7" ry="12" fill={color}
            transform={`rotate(${a} 0 -60)`} />
        ))}
        <circle cx="0" cy="-60" r="6" fill="var(--gold)" />
      </g>
    </g>
  );
}

export function Mushroom({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-10 0 Q-12 -25 -8 -32 L8 -32 Q12 -25 10 0Z" fill="var(--cream)" stroke="var(--wood)" strokeWidth="2" />
      <path d="M-34 -30 Q-30 -66 0 -68 Q30 -66 34 -30 Q0 -22 -34 -30Z" fill="var(--mushroom)" stroke="var(--apple-dark)" strokeWidth="2" />
      <circle cx="-14" cy="-48" r="5" fill="var(--cream)" />
      <circle cx="8" cy="-56" r="4" fill="var(--cream)" />
      <circle cx="18" cy="-40" r="3.5" fill="var(--cream)" />
    </g>
  );
}

export function GrassTuft({ x, y, delay = false }: { x: number; y: number; delay?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`sway sway-slow ${delay ? "sway-delay" : ""}`}>
        <path d="M-14 0 Q-12 -20 -18 -34 M-4 0 Q-2 -28 -6 -44 M6 0 Q8 -24 14 -38 M14 0 Q18 -14 24 -22"
          stroke="var(--forest)" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}
