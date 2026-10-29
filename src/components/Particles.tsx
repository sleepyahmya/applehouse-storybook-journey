// Fixed positions (not random) so server and browser render the same thing.
const sparkles = [
  { left: 8, bottom: 10, size: 5, duration: 9, delay: 0 },
  { left: 18, bottom: 25, size: 4, duration: 11, delay: 3 },
  { left: 30, bottom: 5, size: 6, duration: 10, delay: 6 },
  { left: 44, bottom: 15, size: 3, duration: 12, delay: 1 },
  { left: 58, bottom: 8, size: 5, duration: 9, delay: 4 },
  { left: 70, bottom: 20, size: 4, duration: 13, delay: 2 },
  { left: 82, bottom: 6, size: 6, duration: 10, delay: 5 },
  { left: 92, bottom: 18, size: 4, duration: 11, delay: 7 },
  { left: 64, bottom: 30, size: 3, duration: 14, delay: 8 },
  { left: 24, bottom: 35, size: 3, duration: 12, delay: 9 },
];

const leaves = [
  { left: 5, duration: 14, delay: 0 },
  { left: 35, duration: 18, delay: 6 },
  { left: 75, duration: 16, delay: 3 },
  { left: 55, duration: 20, delay: 10 },
];

export default function Particles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {sparkles.map((s, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${s.left}%`,
            bottom: `${s.bottom}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      {leaves.map((l, i) => (
        <svg
          key={i}
          className="leaf-fall"
          width="22"
          height="22"
          viewBox="0 0 20 20"
          style={{ left: `${l.left}%`, top: 0, animationDuration: `${l.duration}s`, animationDelay: `${l.delay}s` }}
        >
          <path d="M2 18 C2 8 8 2 18 2 C18 12 12 18 2 18Z" fill="var(--leaf)" />
        </svg>
      ))}
    </div>
  );
}
