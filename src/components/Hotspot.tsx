import type { KeyboardEvent, ReactNode } from "react";

type Props = {
  label: string;
  labelX: number;
  labelY: number;
  onSelect: () => void;
  children: ReactNode;
};

// Wraps an illustrated SVG object so it can be hovered, tapped, or reached with the keyboard.
export default function Hotspot({ label, labelX, labelY, onSelect, children }: Props) {
  const width = label.length * 13 + 40;

  function handleKey(e: KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
    }
  }

  return (
    <g className="hotspot" role="button" tabIndex={0} aria-label={label} onClick={onSelect} onKeyDown={handleKey}>
      <g className="hotspot-art">{children}</g>
      <g className="hotspot-label">
        <rect x={labelX - width / 2} y={labelY - 24} width={width} height="44" rx="22"
          fill="var(--cream)" stroke="var(--apple-dark)" strokeWidth="3" />
        <text x={labelX} y={labelY + 6} textAnchor="middle" fontFamily="IM Fell English, serif" fontSize="22" fill="var(--apple-dark)">
          {label}
        </text>
      </g>
    </g>
  );
}
