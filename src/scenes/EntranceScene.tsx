import { useState } from "react";
import AppleHouse from "@/components/AppleHouse";
import Particles from "@/components/Particles";
import { Flower, Mushroom, GrassTuft } from "@/components/GardenDecor";
import { profile } from "@/data/profile";

export default function EntranceScene({ onEnter }: { onEnter: () => void }) {
  const [hovering, setHovering] = useState(false);
  const [entering, setEntering] = useState(false);
  const doorOpen = hovering || entering;

  function enterHouse() {
    if (entering) return;
    setEntering(true);
    // wait for the door + zoom animation, then switch scenes
    setTimeout(onEnter, 2000);
  }

  return (
    <main className="scene">
      <div className={`zoom-stage ${entering ? "entering" : ""}`} style={{ transformOrigin: "50% 80%" }}>
        <svg className="scene-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-labelledby="entrance-title">
          <title id="entrance-title">An apple-shaped house in an enchanted garden</title>
          <defs>
            <radialGradient id="appleGrad" cx="40%" cy="35%" r="70%">
              <stop offset="0%" stopColor="var(--apple-light)" />
              <stop offset="55%" stopColor="var(--apple)" />
              <stop offset="100%" stopColor="var(--apple-dark)" />
            </radialGradient>
            <radialGradient id="windowGlow">
              <stop offset="0%" stopColor="var(--cream)" />
              <stop offset="60%" stopColor="var(--glow)" />
              <stop offset="100%" stopColor="var(--gold)" />
            </radialGradient>
            <radialGradient id="doorGlow" cx="50%" cy="70%">
              <stop offset="0%" stopColor="var(--cream)" />
              <stop offset="100%" stopColor="var(--gold)" />
            </radialGradient>
            <linearGradient id="woodGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="var(--wood-dark)" />
              <stop offset="50%" stopColor="var(--wood)" />
              <stop offset="100%" stopColor="var(--wood-dark)" />
            </linearGradient>
            <radialGradient id="sunGlow">
              <stop offset="0%" stopColor="var(--cream)" />
              <stop offset="40%" stopColor="var(--glow)" stopOpacity="0.8" />
              <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* sun + sunbeams */}
          <circle cx="1280" cy="180" r="260" fill="url(#sunGlow)" />
          <g opacity="0.18">
            {[-30, -10, 10, 30].map((a) => (
              <path key={a} d="M1280 180 L900 1000 L1050 1000Z" fill="var(--glow)" transform={`rotate(${a} 1280 180)`} />
            ))}
          </g>

          {/* clouds */}
          <g className="cloud" opacity="0.8">
            <ellipse cx="200" cy="150" rx="90" ry="30" fill="var(--cream)" />
            <ellipse cx="250" cy="130" rx="60" ry="34" fill="var(--cream)" />
          </g>
          <g className="cloud" style={{ animationDelay: "-30s" }} opacity="0.7">
            <ellipse cx="100" cy="260" rx="70" ry="22" fill="var(--cream)" />
            <ellipse cx="140" cy="245" rx="45" ry="26" fill="var(--cream)" />
          </g>

          {/* far hills and trees */}
          <path d="M0 640 Q300 520 600 610 T1200 590 T1600 600 V1000 H0Z" fill="var(--hill-far)" />
          {([[150, 600], [330, 575], [1300, 585], [1480, 590]] as const).map(([x, y], i) => (
            <g key={i} className={`sway sway-slow ${i % 2 ? "sway-delay" : ""}`}>
              <rect x={x - 8} y={y - 20} width="16" height="60" fill="var(--wood)" />
              <circle cx={x} cy={y - 50} r="50" fill="var(--forest)" />
              <circle cx={x - 20} cy={y - 60} r="6" fill="var(--apple)" />
              <circle cx={x + 18} cy={y - 40} r="6" fill="var(--apple)" />
            </g>
          ))}
          <path d="M0 760 Q400 680 800 740 T1600 720 V1000 H0Z" fill="var(--hill-near)" />

          <AppleHouse doorOpen={doorOpen} label={profile.doorLabel} onHover={setHovering} onEnter={enterHouse} />

          {/* ground + garden path */}
          <path d="M0 870 Q800 840 1600 870 V1000 H0Z" fill="var(--forest)" />
          <path d="M720 884 Q700 940 600 1000 H1000 Q900 940 880 884Z" fill="var(--parchment)" opacity="0.9" />
          {([[760, 910], [835, 935], [740, 965], [870, 975]] as const).map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="26" ry="9" fill="var(--border)" />
          ))}

          {/* flowers, mushrooms, grass */}
          <Mushroom x={540} y={890} scale={1.1} />
          <Mushroom x={590} y={900} scale={0.7} />
          <Mushroom x={1120} y={895} scale={0.9} />
          {[
            [460, 880, "var(--petal-pink)"], [500, 900, "var(--petal-white)"], [660, 895, "var(--gold)"],
            [960, 895, "var(--petal-white)"], [1040, 890, "var(--petal-pink)"], [1180, 900, "var(--gold)"],
            [260, 930, "var(--petal-pink)"], [1360, 935, "var(--petal-white)"], [120, 960, "var(--gold)"],
            [1480, 960, "var(--petal-pink)"],
          ].map(([x, y, c], i) => (
            <Flower key={i} x={x as number} y={y as number} color={c as string} delay={i % 2 === 0} scale={i > 5 ? 1.3 : 1} />
          ))}
          {([[60, 900], [380, 910], [1240, 905], [1550, 900], [690, 990], [940, 990]] as const).map(([x, y], i) => (
            <GrassTuft key={i} x={x} y={y} delay={i % 2 === 1} />
          ))}
        </svg>
      </div>

      <Particles />
      <div className="storybook-overlay" />

      <header className="pointer-events-none absolute inset-x-0 top-6 text-center px-4">
        <h1 className="title-banner text-4xl md:text-6xl">{profile.name}'s Apple Cottage</h1>
        <p className="mt-2 text-lg md:text-2xl italic text-foreground/80">{profile.tagline}</p>
      </header>

      <p className="absolute inset-x-0 bottom-4 text-center text-base md:text-lg italic text-cream drop-shadow">
        Tap or knock on the little door to begin the story ✦
      </p>

      <div className={`fade-veil ${entering ? "on" : ""}`} />
    </main>
  );
}
