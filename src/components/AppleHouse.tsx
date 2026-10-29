import type { KeyboardEvent } from "react";

type Props = {
  doorOpen: boolean;
  label: string;
  onHover: (open: boolean) => void;
  onEnter: () => void;
};

// The apple house is drawn in SVG so the door, windows and smoke animate separately.
export default function AppleHouse({ doorOpen, label, onHover, onEnter }: Props) {
  function handleKey(e: KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onEnter();
    }
  }

  return (
    <g>
      {/* chimney + smoke */}
      <rect x="930" y="250" width="50" height="110" rx="6" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="4" />
      <rect x="922" y="242" width="66" height="22" rx="6" fill="var(--wood-dark)" />
      {[0, 2, 4].map((d) => (
        <circle key={d} className="smoke" cx="955" cy="225" r="18" fill="var(--cream)" style={{ animationDelay: `${d}s` }} />
      ))}

      {/* apple body */}
      <path
        d="M800 330 C700 250 470 270 450 520 C435 720 600 880 720 880 C760 880 780 868 800 868 C820 868 840 880 880 880 C1000 880 1165 720 1150 520 C1130 270 900 250 800 330Z"
        fill="url(#appleGrad)" stroke="var(--apple-dark)" strokeWidth="6"
      />
      {/* shine */}
      <path d="M560 420 C600 360 660 340 700 345 C640 380 600 430 585 500 C570 480 555 450 560 420Z" fill="var(--cream)" opacity="0.35" />
      {/* painted speckles */}
      {([[620, 600], [980, 470], [1040, 640], [700, 760], [900, 780], [560, 700]] as const).map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="5" ry="3" fill="var(--gold)" opacity="0.5" />
      ))}

      {/* stem + leaf */}
      <path d="M800 335 C795 290 805 250 830 220" stroke="var(--wood-dark)" strokeWidth="18" strokeLinecap="round" fill="none" />
      <g className="sway sway-slow">
        <path d="M825 240 C880 190 960 200 990 230 C940 270 870 275 825 240Z" fill="var(--leaf)" stroke="var(--forest-dark)" strokeWidth="4" />
        <path d="M830 240 C880 225 930 225 980 230" stroke="var(--forest-dark)" strokeWidth="3" fill="none" />
      </g>

      {/* round windows */}
      {([[620, 520], [980, 520]] as const).map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="62" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="6" />
          <circle className="window-glow" cx={x} cy={y} r="48" fill="url(#windowGlow)" />
          <path d={`M${x - 48} ${y} H${x + 48} M${x} ${y - 48} V${y + 48}`} stroke="var(--wood-dark)" strokeWidth="6" />
          <path d={`M${x - 70} ${y + 62} Q${x} ${y + 82} ${x + 70} ${y + 62}`} stroke="var(--wood-dark)" strokeWidth="10" strokeLinecap="round" fill="none" />
          {[-40, -15, 15, 40].map((dx) => (
            <circle key={dx} cx={x + dx} cy={y + 72} r="9" fill={dx % 2 ? "var(--petal-pink)" : "var(--petal-white)"} />
          ))}
        </g>
      ))}
      {/* little attic window */}
      <circle cx="800" cy="420" r="30" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="5" />
      <circle className="window-glow" cx="800" cy="420" r="21" fill="url(#windowGlow)" />

      {/* door (the clickable hotspot) */}
      <g
        className={`door-hotspot ${doorOpen ? "door-open" : ""}`}
        role="button"
        tabIndex={0}
        aria-label={`Front door: ${label}`}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        onFocus={() => onHover(true)}
        onBlur={() => onHover(false)}
        onClick={onEnter}
        onKeyDown={handleKey}
      >
        {/* stone arch */}
        <path className="door-frame" d="M720 872 V720 A80 80 0 0 1 880 720 V872Z" fill="var(--wood-dark)" stroke="var(--wood-dark)" strokeWidth="14" />
        {/* warm room light behind door */}
        <path d="M732 872 V722 A68 68 0 0 1 868 722 V872Z" fill="var(--glow)" opacity="0.35" />
        <path className="door-light" d="M732 872 V722 A68 68 0 0 1 868 722 V872Z" fill="url(#doorGlow)" />

        {/* cute character: a little apple sprite */}
        <g className="door-character">
          <ellipse cx="800" cy="866" rx="30" ry="6" fill="var(--wood-dark)" opacity="0.3" />
          <path d="M780 866 V846 M820 866 V846" stroke="var(--wood-dark)" strokeWidth="6" strokeLinecap="round" />
          <path d="M800 790 C780 775 752 785 755 818 C758 845 780 855 800 852 C820 855 842 845 845 818 C848 785 820 775 800 790Z" fill="var(--apple-light)" stroke="var(--apple-dark)" strokeWidth="3" />
          <path d="M800 790 Q798 778 806 770" stroke="var(--wood-dark)" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M805 774 Q822 764 830 774 Q818 782 805 774Z" fill="var(--leaf)" />
          <circle cx="788" cy="815" r="4" fill="var(--wood-dark)" />
          <circle cx="812" cy="815" r="4" fill="var(--wood-dark)" />
          <circle cx="780" cy="826" r="5" fill="var(--petal-pink)" opacity="0.8" />
          <circle cx="820" cy="826" r="5" fill="var(--petal-pink)" opacity="0.8" />
          <path d="M792 828 Q800 836 808 828" stroke="var(--wood-dark)" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M845 815 Q862 800 860 780" stroke="var(--apple-dark)" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>

        {/* wooden door panel - swings open */}
        <g className="door-panel">
          <path d="M732 872 V722 A68 68 0 0 1 868 722 V872Z" fill="url(#woodGrad)" stroke="var(--wood-dark)" strokeWidth="4" />
          {[760, 800, 840].map((x) => (
            <path key={x} d={`M${x} 872 V${x === 800 ? 656 : 680}`} stroke="var(--wood-dark)" strokeWidth="3" opacity="0.6" />
          ))}
          <path d="M732 760 H868 M732 830 H868" stroke="var(--wood-dark)" strokeWidth="6" opacity="0.8" />
          <circle cx="800" cy="715" r="16" fill="var(--glow)" stroke="var(--wood-dark)" strokeWidth="4" />
          <circle cx="850" cy="800" r="7" fill="var(--gold)" stroke="var(--wood-dark)" strokeWidth="2" />
        </g>

        {/* doorstep */}
        <rect x="705" y="868" width="190" height="16" rx="8" fill="var(--parchment)" stroke="var(--wood)" strokeWidth="3" />

        {/* hover label: hanging wooden sign */}
        <g className="hover-label">
          <path d="M760 600 L775 572 M840 600 L825 572" stroke="var(--wood-dark)" strokeWidth="3" />
          <g className="wave">
            <rect x="700" y="545" width="200" height="54" rx="27" fill="var(--cream)" stroke="var(--apple-dark)" strokeWidth="4" />
            <text x="800" y="580" textAnchor="middle" fontFamily="IM Fell English, serif" fontSize="28" fill="var(--apple-dark)">
              {label}
            </text>
          </g>
        </g>
      </g>

      {/* lantern beside door */}
      <path d="M905 700 H935" stroke="var(--wood-dark)" strokeWidth="5" />
      <rect x="922" y="700" width="26" height="38" rx="6" fill="var(--glow)" stroke="var(--wood-dark)" strokeWidth="4" className="window-glow" />
      <circle cx="935" cy="719" r="40" fill="var(--glow)" opacity="0.25" className="window-glow" />
    </g>
  );
}
