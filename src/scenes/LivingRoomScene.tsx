import { useState } from "react";
import Hotspot from "@/components/Hotspot";
import StoryNote from "@/components/StoryNote";
import Particles from "@/components/Particles";
import ScrapbookScene from "@/scenes/ScrapbookScene";
import { roomObjects, type RoomObjectId } from "@/data/roomObjects";

export default function LivingRoomScene({ onLeave }: { onLeave: () => void }) {
  const [opened, setOpened] = useState<RoomObjectId | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  function select(id: RoomObjectId) {
    if (id === "door") onLeave();
    else setOpened(id);
  }

  if (opened === "photos") return <ScrapbookScene onBack={() => setOpened(null)} />;

  return (
    <main className="scene room-scene scene-enter">
      <svg className="scene-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-labelledby="room-title">
        <title id="room-title">A cozy living room inside the apple house</title>
        <defs>
          <pattern id="wallpaper" width="60" height="60" patternUnits="userSpaceOnUse">
            <rect width="60" height="60" fill="var(--cream)" />
            <rect width="30" height="60" fill="var(--parchment)" opacity="0.6" />
            <circle cx="45" cy="20" r="4" fill="var(--petal-pink)" opacity="0.5" />
            <path d="M43 26 Q45 34 47 26" stroke="var(--leaf)" strokeWidth="2" fill="none" opacity="0.5" />
          </pattern>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--wood)" />
            <stop offset="100%" stopColor="var(--wood-dark)" />
          </linearGradient>
          <linearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--sky-top)" />
            <stop offset="100%" stopColor="var(--sky-bottom)" />
          </linearGradient>
          <radialGradient id="lampGlow">
            <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="screenGlow">
            <stop offset="0%" stopColor="var(--leaf)" />
            <stop offset="100%" stopColor="var(--forest-dark)" />
          </radialGradient>
        </defs>

        {/* walls, curved apple ceiling and floor */}
        <rect width="1600" height="1000" fill="url(#wallpaper)" />
        <path d="M0 0 H1600 V160 Q800 40 0 160Z" fill="var(--apple-dark)" />
        <path d="M0 160 Q800 40 1600 160" stroke="var(--wood-dark)" strokeWidth="14" fill="none" />
        {[300, 800, 1300].map((x) => (
          <path key={x} d={`M${x} ${x === 800 ? 100 : 125} V0`} stroke="var(--wood-dark)" strokeWidth="18" />
        ))}
        <rect y="760" width="1600" height="240" fill="url(#floorGrad)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M0 ${790 + i * 45} H1600`} stroke="var(--wood-dark)" strokeWidth="3" opacity="0.5" />
        ))}
        <rect y="745" width="1600" height="20" fill="var(--wood-dark)" />
        {/* rug */}
        <ellipse cx="760" cy="900" rx="380" ry="70" fill="var(--apple)" opacity="0.85" />
        <ellipse cx="760" cy="900" rx="330" ry="52" fill="none" stroke="var(--gold)" strokeWidth="5" strokeDasharray="14 10" />

        {/* hanging lamp */}
        <path d="M760 100 V200" stroke="var(--wood-dark)" strokeWidth="4" />
        <circle cx="760" cy="250" r="200" fill="url(#lampGlow)" className="window-glow" />
        <path d="M720 200 H800 L830 245 H690Z" fill="var(--gold)" stroke="var(--wood-dark)" strokeWidth="4" />
        <circle cx="760" cy="252" r="12" fill="var(--cream)" />

        {/* FRONT DOOR */}
        <Hotspot label={roomObjects.door.label} labelX={130} labelY={400} onSelect={() => select("door")}>
          <path d="M40 760 V520 A90 90 0 0 1 220 520 V760Z" fill="var(--wood-dark)" />
          <path d="M55 760 V525 A75 75 0 0 1 205 525 V760Z" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="4" />
          <path d="M90 760 V480 M130 760 V452 M170 760 V480" stroke="var(--wood-dark)" strokeWidth="3" opacity="0.5" />
          <circle cx="130" cy="520" r="18" fill="var(--glow)" stroke="var(--wood-dark)" strokeWidth="4" />
          <circle cx="185" cy="650" r="8" fill="var(--gold)" stroke="var(--wood-dark)" strokeWidth="2" />
        </Hotspot>

        {/* BOOKSHELF */}
        <Hotspot label={roomObjects.books.label} labelX={360} labelY={210} onSelect={() => select("books")}>
          <rect x="250" y="240" width="220" height="510" rx="10" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="6" />
          {[250, 370, 490, 610].map((y, row) => (
            <g key={y}>
              <rect x="266" y={y + 10} width="188" height="100" fill="var(--wood-dark)" />
              {[0, 1, 2, 3, 4, 5, 6].map((b) => {
                const colors = ["var(--apple)", "var(--forest)", "var(--gold)", "var(--petal-pink)", "var(--apple-dark)", "var(--leaf)", "var(--parchment)"];
                const h = 70 + ((b * 7 + row * 3) % 4) * 7;
                return (
                  <rect key={b} x={272 + b * 25} y={y + 110 - h} width="20" height={h} rx="3"
                    fill={colors[(b + row) % colors.length]} stroke="var(--wood-dark)" strokeWidth="1.5"
                    transform={b === 6 && row % 2 ? `rotate(12 ${282 + b * 25} ${y + 110})` : undefined} />
                );
              })}
              <rect x="258" y={y + 108} width="204" height="10" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="2" />
            </g>
          ))}
          <path d="M455 240 Q470 280 460 330" stroke="var(--leaf)" strokeWidth="5" fill="none" className="sway sway-slow" />
        </Hotspot>

        {/* WINDOW to the fruit garden */}
        <Hotspot label={roomObjects.window.label} labelX={690} labelY={185} onSelect={() => select("window")}>
          <path d="M540 560 V340 A150 150 0 0 1 840 340 V560Z" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="8" />
          <path d="M560 545 V345 A130 130 0 0 1 820 345 V545Z" fill="url(#gardenSky)" />
          <path d="M560 470 Q690 430 820 470 V545 H560Z" fill="var(--hill-near)" />
          {([[610, 455], [700, 440], [780, 460]] as const).map(([x, y], i) => (
            <g key={i} className={`sway sway-slow ${i % 2 ? "sway-delay" : ""}`}>
              <rect x={x - 5} y={y} width="10" height="40" fill="var(--wood)" />
              <circle cx={x} cy={y - 18} r="32" fill="var(--forest)" />
              <circle cx={x - 12} cy={y - 24} r="6" fill={i === 1 ? "var(--gold)" : "var(--apple)"} />
              <circle cx={x + 12} cy={y - 10} r="6" fill={i === 1 ? "var(--gold)" : "var(--apple)"} />
            </g>
          ))}
          <path d="M690 210 V545 M560 400 H820" stroke="var(--wood-dark)" strokeWidth="8" />
          {/* curtains */}
          <path d="M520 200 Q560 380 530 580 L500 580 Q520 380 490 200Z" fill="var(--apple)" stroke="var(--apple-dark)" strokeWidth="3" />
          <path d="M860 200 Q820 380 850 580 L880 580 Q860 380 890 200Z" fill="var(--apple)" stroke="var(--apple-dark)" strokeWidth="3" />
          <rect x="525" y="555" width="330" height="20" rx="6" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="3" />
          <path d="M575 555 Q570 520 590 505 Q610 520 600 555Z" fill="var(--leaf)" />
          <rect x="570" y="545" width="35" height="18" rx="4" fill="var(--mushroom)" />
        </Hotspot>

        {/* PHOTO FRAMES */}
        <Hotspot label={roomObjects.photos.label} labelX={1040} labelY={195} onSelect={() => select("photos")}>
          <path d="M1040 200 L960 270 M1040 200 L1120 260" stroke="var(--wood-dark)" strokeWidth="2" />
          <circle cx="1040" cy="200" r="5" fill="var(--gold)" />
          <g transform="rotate(-4 970 320)">
            <rect x="920" y="265" width="100" height="120" rx="6" fill="var(--gold)" stroke="var(--wood-dark)" strokeWidth="4" />
            <rect x="932" y="277" width="76" height="96" fill="var(--sky-bottom)" />
            <circle cx="970" cy="315" r="16" fill="var(--wood)" />
            <path d="M942 373 Q970 330 998 373Z" fill="var(--apple)" />
          </g>
          <g transform="rotate(5 1120 310)">
            <ellipse cx="1120" cy="315" rx="52" ry="62" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="4" />
            <ellipse cx="1120" cy="315" rx="40" ry="50" fill="var(--petal-pink)" />
            <path d="M1105 312 C1105 296 1120 296 1120 308 C1120 296 1135 296 1135 312 C1135 326 1120 336 1120 340 C1120 336 1105 326 1105 312Z" fill="var(--apple)" />
          </g>
          <rect x="990" y="405" width="90" height="70" rx="4" fill="var(--wood-dark)" />
          <rect x="1000" y="415" width="70" height="50" fill="var(--hill-far)" />
          <circle cx="1050" cy="430" r="8" fill="var(--glow)" />
        </Hotspot>

        {/* COMPUTER DESK */}
        <Hotspot label={roomObjects.computer.label} labelX={1040} labelY={510} onSelect={() => select("computer")}>
          <rect x="890" y="650" width="300" height="22" rx="6" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="4" />
          <rect x="905" y="672" width="22" height="90" fill="var(--wood-dark)" />
          <rect x="1153" y="672" width="22" height="90" fill="var(--wood-dark)" />
          <rect x="1080" y="672" width="80" height="60" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="3" />
          <circle cx="1120" cy="702" r="5" fill="var(--gold)" />
          {/* retro monitor */}
          <rect x="960" y="540" width="150" height="110" rx="14" fill="var(--parchment)" stroke="var(--wood-dark)" strokeWidth="4" />
          <rect x="975" y="553" width="120" height="78" rx="10" fill="url(#screenGlow)" className="window-glow" />
          <text x="985" y="580" fontFamily="monospace" fontSize="14" fill="var(--glow)">{"> hello"}</text>
          <rect x="985" y="590" width="10" height="14" fill="var(--glow)" className="blink" />
          <rect x="1010" y="640" width="50" height="12" fill="var(--parchment)" stroke="var(--wood-dark)" strokeWidth="3" />
          <rect x="950" y="632" width="120" height="14" rx="4" fill="var(--parchment)" stroke="var(--wood-dark)" strokeWidth="2" transform="translate(0 6)" />
          {/* mug */}
          <rect x="1130" y="620" width="28" height="30" rx="5" fill="var(--apple)" stroke="var(--apple-dark)" strokeWidth="2" />
          <path d="M1140 612 Q1135 600 1142 590" stroke="var(--cream)" strokeWidth="3" fill="none" className="smoke" />
          {/* chair */}
          <path d="M1000 690 V760 M1060 690 V760" stroke="var(--wood-dark)" strokeWidth="8" />
          <rect x="985" y="680" width="90" height="16" rx="6" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="3" />
        </Hotspot>

        {/* CABINET + BOUQUET */}
        <rect x="1240" y="560" width="290" height="200" rx="12" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="6" />
        <rect x="1258" y="580" width="118" height="160" rx="8" fill="none" stroke="var(--wood-dark)" strokeWidth="4" />
        <rect x="1394" y="580" width="118" height="160" rx="8" fill="none" stroke="var(--wood-dark)" strokeWidth="4" />
        <circle cx="1370" cy="660" r="6" fill="var(--gold)" />
        <circle cx="1400" cy="660" r="6" fill="var(--gold)" />
        <rect x="1230" y="548" width="310" height="18" rx="6" fill="var(--wood-dark)" />
        {/* letters on cabinet */}
        <rect x="1440" y="528" width="60" height="22" fill="var(--cream)" stroke="var(--wood)" strokeWidth="2" transform="rotate(-6 1470 540)" />
        <circle cx="1470" cy="538" r="5" fill="var(--apple)" />

        <Hotspot label={roomObjects.bouquet.label} labelX={1340} labelY={300} onSelect={() => select("bouquet")}>
          <path d="M1310 548 Q1300 500 1320 470 H1360 Q1380 500 1370 548Z" fill="var(--petal-white)" stroke="var(--wood)" strokeWidth="3" />
          <path d="M1318 490 H1362" stroke="var(--petal-pink)" strokeWidth="6" />
          <g className="sway sway-slow">
            {([[-40, -80], [0, -110], [40, -85], [-20, -60], [25, -55], [-55, -45], [55, -45]] as const).map(([dx, dy], i) => (
              <g key={i}>
                <path d={`M1340 470 Q${1340 + dx / 2} ${470 + dy / 2} ${1340 + dx} ${470 + dy}`} stroke="var(--forest)" strokeWidth="3" fill="none" />
                <circle cx={1340 + dx} cy={470 + dy} r="16" fill={i % 3 === 0 ? "var(--apple)" : i % 3 === 1 ? "var(--petal-pink)" : "var(--petal-white)"} />
                <circle cx={1340 + dx} cy={470 + dy} r="5" fill="var(--gold)" />
              </g>
            ))}
          </g>
        </Hotspot>

        {/* table, chairs, tea and letters (decor) */}
        <ellipse cx="700" cy="770" rx="150" ry="28" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="5" />
        <path d="M620 790 L600 900 M780 790 L800 900 M700 798 V905" stroke="var(--wood-dark)" strokeWidth="10" strokeLinecap="round" />
        <path d="M640 760 Q650 740 668 760Z" fill="var(--cream)" stroke="var(--wood)" strokeWidth="2" />
        <rect x="690" y="752" width="44" height="14" fill="var(--cream)" stroke="var(--wood)" strokeWidth="2" transform="rotate(8 712 760)" />
        <circle cx="770" cy="758" r="10" fill="var(--apple)" />
        <path d="M770 748 Q772 740 778 738" stroke="var(--wood-dark)" strokeWidth="2" fill="none" />
        {[480, 920].map((x) => (
          <g key={x}>
            <path d={`M${x} 690 V860 M${x + (x < 700 ? 60 : -60)} 790 V860`} stroke="var(--wood-dark)" strokeWidth="8" />
            <rect x={x < 700 ? x - 6 : x - 66} y="780" width="72" height="16" rx="6" fill="var(--wood)" stroke="var(--wood-dark)" strokeWidth="3" />
          </g>
        ))}

        {/* potted plant */}
        <path d="M1550 760 L1540 700 H1590 L1580 760Z" fill="var(--mushroom)" />
        <g className="sway">
          <path d="M1565 700 Q1540 640 1555 600 M1565 700 Q1590 650 1585 610" stroke="var(--forest)" strokeWidth="6" fill="none" />
          <ellipse cx="1555" cy="610" rx="14" ry="24" fill="var(--leaf)" />
          <ellipse cx="1585" cy="620" rx="12" ry="22" fill="var(--leaf)" />
        </g>
      </svg>

      <Particles />
      <div className="storybook-overlay" />

      <button className="help-button" aria-label="What can I explore?" onClick={() => setShowHelp(true)}>?</button>

      {showHelp && (
        <StoryNote title="Explore the room" onClose={() => setShowHelp(false)}>
          <p className="italic text-muted-foreground">Hover or tap these things to discover my story:</p>
          <ul className="mt-3 space-y-2 text-left">
            {Object.values(roomObjects).map((o) => (
              <li key={o.label}>✦ <strong>{o.label}</strong> — {o.hint}</li>
            ))}
          </ul>
        </StoryNote>
      )}

      {opened && (
        <StoryNote title={roomObjects[opened].label} onClose={() => setOpened(null)}>
          <p className="italic">This chapter is still being written… it opens in a coming milestone. ✦</p>
        </StoryNote>
      )}
    </main>
  );
}
