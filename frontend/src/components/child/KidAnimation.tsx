import React from "react";
import { TimerStatus } from "../../../../types";
import "./KidAnimation.css";

const SCENES = ["tv", "games", "party"] as const;
type Scene = (typeof SCENES)[number];

const SCENE_INTERVAL_MS = 20000;

const nextScene = (current: Scene): Scene => {
  const others = SCENES.filter(s => s !== current);
  return others[Math.floor(Math.random() * others.length)];
};

const Background = () => (
  <g>
    <rect x="0" y="0" width="240" height="140" fill="#7ec8ff" />
    <g className="sun spin">
      <rect x="205" y="2" width="6" height="6" fill="#ffd93b" />
      <rect x="205" y="32" width="6" height="6" fill="#ffd93b" />
      <rect x="190" y="17" width="6" height="6" fill="#ffd93b" />
      <rect x="226" y="17" width="6" height="6" fill="#ffd93b" />
      <rect x="198" y="10" width="20" height="20" fill="#ffd93b" />
    </g>
    <g className="cloud c1" fill="#ffffff" opacity="0.9">
      <rect x="28" y="18" width="34" height="10" />
      <rect x="36" y="10" width="20" height="10" />
    </g>
    <g className="cloud c2" fill="#ffffff" opacity="0.8">
      <rect x="118" y="34" width="28" height="8" />
      <rect x="124" y="28" width="16" height="8" />
    </g>
    <rect x="0" y="108" width="240" height="32" fill="#6abe30" />
    <rect x="0" y="108" width="240" height="6" fill="#4f9e26" />
    <rect x="0" y="114" width="240" height="26" fill="#8a5a2b" />
    <rect x="20" y="122" width="8" height="4" fill="#6f4520" />
    <rect x="70" y="128" width="10" height="4" fill="#6f4520" />
    <rect x="140" y="120" width="8" height="4" fill="#6f4520" />
    <rect x="200" y="126" width="12" height="4" fill="#6f4520" />
  </g>
);

const TvScene = () => (
  <g>
    <rect x="150" y="100" width="80" height="6" fill="#5b3a1e" />
    <rect x="156" y="106" width="6" height="6" fill="#5b3a1e" />
    <rect x="218" y="106" width="6" height="6" fill="#5b3a1e" />
    <rect x="186" y="32" width="4" height="10" fill="#33323e" />
    <rect x="184" y="27" width="8" height="6" fill="#ff5f57" />
    <rect x="154" y="42" width="72" height="58" rx="3" fill="#33323e" />
    <rect x="159" y="47" width="62" height="44" fill="#10131f" />
    <rect className="tv-block b1" x="163" y="70" width="12" height="12" fill="#ff5f57" />
    <rect className="tv-block b2" x="177" y="70" width="12" height="12" fill="#febc2e" />
    <rect className="tv-block b3" x="191" y="70" width="12" height="12" fill="#28c840" />
    <rect className="tv-ball" x="198" y="52" width="8" height="8" fill="#ffd93b" />
    <rect className="tv-glare" x="159" y="47" width="62" height="44" fill="#ffffff" />
    <rect x="8" y="62" width="16" height="48" fill="#c9742a" />
    <rect x="8" y="88" width="98" height="22" fill="#e8933a" />
    <rect x="94" y="70" width="12" height="40" fill="#c9742a" />
    <rect x="54" y="88" width="3" height="22" fill="#c9742a" />
    <rect x="48" y="92" width="22" height="8" fill="#34495e" />
    <rect x="66" y="94" width="6" height="6" fill="#22222c" />
    <rect x="34" y="68" width="24" height="24" fill="#e74c3c" />
    <rect x="54" y="74" width="14" height="6" fill="#f1c27d" />
    <rect x="66" y="70" width="6" height="10" fill="#22222c" />
    <rect x="67" y="71" width="4" height="2" fill="#ff5f57" />
    <g className="kid-bob">
      <rect x="36" y="48" width="20" height="20" fill="#f1c27d" />
      <rect x="36" y="44" width="20" height="7" fill="#5b3a1e" />
      <rect x="41" y="55" width="3" height="4" fill="#222222" />
      <rect x="49" y="55" width="3" height="4" fill="#222222" />
      <rect x="44" y="62" width="6" height="2" fill="#a5652f" />
    </g>
    <rect x="14" y="96" width="4" height="4" fill="#ffd93b" />
    <rect x="19" y="95" width="4" height="4" fill="#ffd93b" />
    <rect x="16" y="92" width="4" height="4" fill="#ffd93b" />
    <rect x="12" y="100" width="14" height="10" fill="#f5f5f5" />
  </g>
);

const GamesScene = () => (
  <g>
    <rect x="64" y="102" width="20" height="6" fill="#1c1c24" />
    <rect x="70" y="96" width="8" height="6" fill="#1c1c24" />
    <rect x="20" y="28" width="108" height="70" rx="3" fill="#2d2d3a" />
    <rect x="26" y="34" width="96" height="58" fill="#123a6b" />
    <g className="cloud c3" fill="#ffffff" opacity="0.8">
      <rect x="34" y="42" width="18" height="6" />
    </g>
    <rect x="26" y="80" width="96" height="12" fill="#3f8f3f" />
    <rect x="26" y="80" width="96" height="3" fill="#57b957" />
    <rect className="game-hero" x="40" y="64" width="16" height="16" fill="#ff5f57" />
    <rect x="48" y="68" width="4" height="4" fill="#ffffff" />
    <rect x="92" y="68" width="14" height="12" fill="#8a5a2b" />
    <rect className="game-coin k1" x="62" y="48" width="7" height="7" fill="#ffd93b" />
    <rect className="game-coin k2" x="76" y="42" width="7" height="7" fill="#ffd93b" />
    <rect x="166" y="100" width="34" height="8" fill="#2c3e50" />
    <rect x="168" y="76" width="30" height="24" fill="#2ecc71" />
    <rect x="158" y="82" width="12" height="6" fill="#f1c27d" />
    <rect x="196" y="82" width="12" height="6" fill="#f1c27d" />
    <rect x="168" y="92" width="28" height="12" rx="2" fill="#22222c" />
    <rect x="172" y="97" width="8" height="3" fill="#666666" />
    <rect className="pad-btn p1" x="188" y="95" width="4" height="4" fill="#ff5f57" />
    <rect className="pad-btn p2" x="193" y="98" width="4" height="4" fill="#4fc3f7" />
    <g className="kid-bob b2">
      <rect x="172" y="54" width="22" height="20" fill="#f1c27d" />
      <rect x="172" y="50" width="22" height="7" fill="#2f2f2f" />
      <rect x="178" y="61" width="3" height="4" fill="#222222" />
      <rect x="186" y="61" width="3" height="4" fill="#222222" />
      <rect x="180" y="68" width="8" height="2" fill="#a5652f" />
    </g>
  </g>
);

const CONFETTI_COLORS = [
  "#ff5f57",
  "#febc2e",
  "#28c840",
  "#4fc3f7",
  "#e74c3c",
  "#9b59b6",
  "#f1c40f",
  "#ff8c42",
  "#2ecc71",
  "#ff6b9d",
  "#54d1db",
  "#f368e0"
];

const PartyScene = () => (
  <g>
    {CONFETTI_COLORS.map((color, i) => (
      <rect
        key={i}
        className="confetti"
        x={18 + i * 18}
        y="0"
        width="5"
        height="5"
        fill={color}
        style={{
          animationDelay: `${(-i * 0.37).toFixed(2)}s`,
          animationDuration: `${(2.2 + (i % 4) * 0.4).toFixed(2)}s`
        }}
      />
    ))}
    <rect className="sparkle s1" x="58" y="28" width="5" height="5" fill="#ffffff" />
    <rect className="sparkle s2" x="182" y="24" width="5" height="5" fill="#ffffff" />
    <rect className="sparkle s3" x="100" y="14" width="5" height="5" fill="#ffffff" />
    <rect className="sparkle s4" x="150" y="38" width="5" height="5" fill="#ffffff" />
    <rect x="16" y="92" width="22" height="18" fill="#e74c3c" />
    <rect x="25" y="92" width="4" height="18" fill="#ffd93b" />
    <rect x="204" y="94" width="20" height="16" fill="#9b59b6" />
    <rect x="212" y="94" width="4" height="16" fill="#ffd93b" />
    <g className="party-kid">
      <rect x="112" y="94" width="8" height="14" fill="#34495e" />
      <rect x="124" y="94" width="8" height="14" fill="#34495e" />
      <rect x="110" y="106" width="10" height="4" fill="#22222c" />
      <rect x="124" y="106" width="10" height="4" fill="#22222c" />
      <rect x="108" y="70" width="28" height="24" fill="#f1c40f" />
      <rect x="98" y="56" width="8" height="16" fill="#f1c40f" />
      <rect x="138" y="56" width="8" height="16" fill="#f1c40f" />
      <rect x="98" y="52" width="8" height="5" fill="#f1c27d" />
      <rect x="138" y="52" width="8" height="5" fill="#f1c27d" />
      <rect x="111" y="48" width="22" height="20" fill="#f1c27d" />
      <rect x="111" y="44" width="22" height="7" fill="#8b5a2b" />
      <rect x="117" y="55" width="3" height="4" fill="#222222" />
      <rect x="125" y="55" width="3" height="4" fill="#222222" />
      <rect x="117" y="62" width="10" height="3" fill="#7a4a21" />
    </g>
  </g>
);

const ExpiredOverlay = () => (
  <g>
    <rect className="expired-tint" x="0" y="0" width="240" height="140" fill="#d81f26" opacity="0.55" />
    <rect x="116" y="44" width="8" height="26" fill="#ffffff" />
    <rect x="116" y="76" width="8" height="8" fill="#ffffff" />
  </g>
);

interface Props {
  status: TimerStatus;
}

export const KidAnimation = ({ status }: Props) => {
  const [scene, setScene] = React.useState<Scene>("tv");
  const running = status === "running";

  React.useEffect(() => {
    if (!running) return;
    const interval = setInterval(
      () => setScene(prev => nextScene(prev)),
      SCENE_INTERVAL_MS
    );
    return () => clearInterval(interval);
  }, [running]);

  const className =
    "kid-animation" +
    (status === "paused" ? " paused" : "") +
    (status === "expired" ? " expired" : "");

  return (
    <div
      className={className}
      data-testid="kid-animation"
      data-scene={scene}
      data-status={status}
    >
      <svg viewBox="0 0 240 140" aria-hidden="true">
        <Background />
        {scene === "tv" && <TvScene />}
        {scene === "games" && <GamesScene />}
        {scene === "party" && <PartyScene />}
        {status === "expired" && <ExpiredOverlay />}
      </svg>
    </div>
  );
};

export default KidAnimation;
