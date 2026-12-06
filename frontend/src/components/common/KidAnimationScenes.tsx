import React from "react";

export const SCENES = [
  "tv",
  "games",
  "party",
  "swing",
  "skateboard",
  "soccer",
  "boardgame",
  "bike",
  "reading",
  "drawing",
  "bricks",
  "trampoline"
] as const;

export type Scene = (typeof SCENES)[number];

export const Background = () => (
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

const SwingScene = () => (
  <g>
    <rect x="28" y="42" width="6" height="66" fill="#8a5a2b" />
    <rect x="96" y="42" width="6" height="66" fill="#8a5a2b" />
    <rect x="24" y="36" width="80" height="7" fill="#8a5a2b" />
    <g className="swing">
      <rect x="50" y="43" width="3" height="40" fill="#555555" />
      <rect x="76" y="43" width="3" height="40" fill="#555555" />
      <rect x="46" y="83" width="38" height="6" fill="#e74c3c" />
      <rect x="56" y="89" width="6" height="14" fill="#34495e" />
      <rect x="68" y="89" width="6" height="14" fill="#34495e" />
      <rect x="54" y="64" width="22" height="20" fill="#4fc3f7" />
      <rect x="48" y="68" width="8" height="5" fill="#f1c27d" />
      <rect x="74" y="68" width="8" height="5" fill="#f1c27d" />
      <rect x="57" y="48" width="16" height="16" fill="#f1c27d" />
      <rect x="57" y="44" width="16" height="6" fill="#5b3a1e" />
      <rect x="61" y="55" width="3" height="3" fill="#222222" />
      <rect x="68" y="55" width="3" height="3" fill="#222222" />
      <rect x="63" y="61" width="6" height="2" fill="#a5652f" />
    </g>
    <rect x="168" y="70" width="10" height="38" fill="#febc2e" />
    <rect x="178" y="74" width="26" height="6" fill="#febc2e" />
    <rect x="188" y="84" width="24" height="6" fill="#f5a623" />
    <rect x="198" y="94" width="22" height="6" fill="#febc2e" />
    <rect x="167" y="62" width="14" height="8" fill="#28c840" />
    <rect x="170" y="50" width="12" height="12" fill="#f1c27d" />
    <rect x="170" y="47" width="12" height="4" fill="#2f2f2f" />
  </g>
);

const SkateboardScene = () => (
  <g>
    <rect className="speed sp1" x="58" y="70" width="18" height="4" fill="#ffffff" />
    <rect className="speed sp2" x="48" y="84" width="12" height="4" fill="#ffffff" />
    <rect className="speed sp3" x="62" y="96" width="14" height="4" fill="#ffffff" />
    <g className="skate-ride">
      <rect x="92" y="100" width="56" height="6" fill="#8a5a2b" />
      <rect className="wheel" x="100" y="106" width="9" height="9" fill="#22222c" />
      <rect className="wheel" x="131" y="106" width="9" height="9" fill="#22222c" />
      <rect x="110" y="84" width="6" height="16" fill="#34495e" />
      <rect x="122" y="84" width="6" height="16" fill="#34495e" />
      <rect x="108" y="98" width="10" height="4" fill="#22222c" />
      <rect x="122" y="98" width="10" height="4" fill="#22222c" />
      <rect x="105" y="62" width="28" height="22" fill="#9b59b6" />
      <rect x="94" y="66" width="11" height="6" fill="#f1c27d" />
      <rect x="133" y="66" width="11" height="6" fill="#f1c27d" />
      <g className="kid-bob">
        <rect x="109" y="44" width="20" height="18" fill="#f1c27d" />
        <rect x="109" y="40" width="20" height="7" fill="#2f2f2f" />
        <rect x="114" y="51" width="3" height="4" fill="#222222" />
        <rect x="122" y="51" width="3" height="4" fill="#222222" />
        <rect x="117" y="58" width="7" height="2" fill="#a5652f" />
      </g>
    </g>
  </g>
);

const SoccerScene = () => (
  <g>
    <rect x="192" y="62" width="6" height="46" fill="#ffffff" />
    <rect x="230" y="62" width="6" height="46" fill="#ffffff" />
    <rect x="192" y="58" width="44" height="6" fill="#ffffff" />
    <rect x="198" y="66" width="32" height="2" fill="#ffffff" opacity="0.5" />
    <rect x="198" y="76" width="32" height="2" fill="#ffffff" opacity="0.5" />
    <rect x="198" y="86" width="32" height="2" fill="#ffffff" opacity="0.5" />
    <rect x="206" y="64" width="2" height="44" fill="#ffffff" opacity="0.5" />
    <rect x="216" y="64" width="2" height="44" fill="#ffffff" opacity="0.5" />
    <rect x="226" y="64" width="2" height="44" fill="#ffffff" opacity="0.5" />
    <g className="soccer-ball">
      <rect x="40" y="94" width="14" height="14" fill="#ffffff" />
      <rect x="44" y="98" width="5" height="5" fill="#222222" />
    </g>
    <rect x="72" y="92" width="20" height="7" fill="#34495e" />
    <rect x="54" y="94" width="7" height="12" fill="#34495e" />
    <rect x="52" y="70" width="24" height="26" fill="#28c840" />
    <rect x="44" y="76" width="10" height="6" fill="#f1c27d" />
    <rect x="74" y="72" width="10" height="6" fill="#f1c27d" />
    <g className="kid-bob b2">
      <rect x="55" y="52" width="18" height="18" fill="#f1c27d" />
      <rect x="55" y="48" width="18" height="7" fill="#5b3a1e" />
      <rect x="60" y="59" width="3" height="4" fill="#222222" />
      <rect x="67" y="59" width="3" height="4" fill="#222222" />
      <rect x="62" y="66" width="7" height="2" fill="#a5652f" />
    </g>
  </g>
);

const BoardGameScene = () => (
  <g>
    <rect x="58" y="86" width="124" height="9" fill="#8a5a2b" />
    <rect x="66" y="95" width="8" height="13" fill="#6f4520" />
    <rect x="166" y="95" width="8" height="13" fill="#6f4520" />
    <rect x="74" y="78" width="92" height="8" fill="#f4e1c1" />
    <rect x="92" y="78" width="2" height="8" fill="#d9b98c" />
    <rect x="110" y="78" width="2" height="8" fill="#d9b98c" />
    <rect x="128" y="78" width="2" height="8" fill="#d9b98c" />
    <rect x="146" y="78" width="2" height="8" fill="#d9b98c" />
    <rect x="80" y="72" width="6" height="6" fill="#e74c3c" />
    <rect x="116" y="72" width="6" height="6" fill="#4fc3f7" />
    <rect x="140" y="72" width="6" height="6" fill="#28c840" />
    <g className="dice d1">
      <rect x="98" y="58" width="13" height="13" fill="#ffffff" />
      <rect x="101" y="61" width="3" height="3" fill="#222222" />
      <rect x="106" y="66" width="3" height="3" fill="#222222" />
    </g>
    <g className="dice d2">
      <rect x="118" y="62" width="11" height="11" fill="#ffffff" />
      <rect x="121" y="65" width="3" height="3" fill="#222222" />
    </g>
    <rect x="98" y="56" width="34" height="24" fill="#e67e22" />
    <rect x="88" y="64" width="12" height="6" fill="#f1c27d" />
    <rect x="126" y="64" width="12" height="6" fill="#f1c27d" />
    <g className="kid-bob">
      <rect x="106" y="36" width="22" height="20" fill="#f1c27d" />
      <rect x="106" y="32" width="22" height="7" fill="#8b5a2b" />
      <rect x="112" y="43" width="3" height="4" fill="#222222" />
      <rect x="121" y="43" width="3" height="4" fill="#222222" />
      <rect x="115" y="50" width="8" height="2" fill="#a5652f" />
    </g>
  </g>
);

const BikeScene = () => (
  <g>
    <rect className="speed sp1" x="30" y="66" width="18" height="4" fill="#ffffff" />
    <rect className="speed sp2" x="22" y="80" width="12" height="4" fill="#ffffff" />
    <rect className="speed sp3" x="34" y="94" width="14" height="4" fill="#ffffff" />
    <g className="wheel">
      <rect x="58" y="90" width="26" height="26" fill="#22222c" />
      <rect x="66" y="98" width="10" height="10" fill="#989aa2" />
    </g>
    <g className="wheel">
      <rect x="128" y="90" width="26" height="26" fill="#22222c" />
      <rect x="136" y="98" width="10" height="10" fill="#989aa2" />
    </g>
    <rect x="84" y="82" width="44" height="6" fill="#e74c3c" />
    <rect x="88" y="70" width="6" height="14" fill="#e74c3c" />
    <rect x="82" y="66" width="16" height="5" fill="#22222c" />
    <rect x="124" y="68" width="5" height="16" fill="#e74c3c" />
    <rect x="118" y="64" width="16" height="5" fill="#22222c" />
    <rect className="pedal" x="104" y="88" width="6" height="18" fill="#555555" />
    <rect x="100" y="70" width="6" height="18" fill="#34495e" />
    <rect x="92" y="48" width="22" height="22" fill="#f1c40f" />
    <rect x="112" y="54" width="14" height="6" fill="#f1c27d" />
    <g className="kid-bob b2">
      <rect x="96" y="32" width="18" height="17" fill="#f1c27d" />
      <rect x="96" y="28" width="18" height="7" fill="#2f2f2f" />
      <rect x="101" y="39" width="3" height="4" fill="#222222" />
      <rect x="108" y="39" width="3" height="4" fill="#222222" />
      <rect x="104" y="46" width="7" height="2" fill="#a5652f" />
    </g>
  </g>
);

const ReadingScene = () => (
  <g>
    <rect x="38" y="76" width="13" height="32" fill="#8a5a2b" />
    <rect x="22" y="50" width="46" height="26" fill="#3f8f3f" />
    <rect x="30" y="42" width="30" height="10" fill="#4f9e26" />
    <rect className="sparkle s1" x="60" y="40" width="5" height="5" fill="#ffd93b" />
    <rect className="sparkle s3" x="18" y="60" width="5" height="5" fill="#ffd93b" />
    <rect x="72" y="102" width="28" height="7" fill="#34495e" />
    <rect x="74" y="84" width="24" height="20" fill="#4fc3f7" />
    <g className="kid-bob">
      <rect x="78" y="66" width="18" height="18" fill="#f1c27d" />
      <rect x="78" y="62" width="18" height="7" fill="#5b3a1e" />
      <rect x="82" y="73" width="3" height="4" fill="#222222" />
      <rect x="90" y="73" width="3" height="4" fill="#222222" />
    </g>
    <rect x="94" y="88" width="20" height="13" fill="#e74c3c" />
    <rect className="page" x="97" y="90" width="15" height="9" fill="#ffffff" />
    <rect x="94" y="88" width="3" height="13" fill="#c0392b" />
  </g>
);

const DrawingScene = () => (
  <g>
    <rect x="152" y="72" width="5" height="36" fill="#8a5a2b" />
    <rect x="186" y="72" width="5" height="36" fill="#8a5a2b" />
    <rect x="168" y="68" width="5" height="40" fill="#8a5a2b" />
    <rect x="146" y="38" width="50" height="36" fill="#8a5a2b" />
    <rect x="150" y="42" width="42" height="28" fill="#ffffff" />
    <rect className="stroke st1" x="154" y="46" width="14" height="5" fill="#ff5f57" />
    <rect className="stroke st2" x="170" y="52" width="16" height="5" fill="#4fc3f7" />
    <rect className="stroke st3" x="156" y="60" width="20" height="5" fill="#28c840" />
    <rect className="stroke st4" x="172" y="64" width="12" height="4" fill="#febc2e" />
    <rect x="60" y="100" width="10" height="8" fill="#e74c3c" />
    <rect x="74" y="102" width="10" height="6" fill="#4fc3f7" />
    <rect x="88" y="78" width="24" height="28" fill="#ff8c42" />
    <rect x="84" y="84" width="8" height="6" fill="#f1c27d" />
    <rect x="110" y="84" width="20" height="6" fill="#f1c27d" />
    <rect x="128" y="78" width="4" height="12" fill="#8a5a2b" />
    <rect x="128" y="74" width="4" height="5" fill="#e74c3c" />
    <g className="kid-bob b2">
      <rect x="93" y="58" width="19" height="19" fill="#f1c27d" />
      <rect x="93" y="54" width="19" height="7" fill="#8b5a2b" />
      <rect x="98" y="65" width="3" height="4" fill="#222222" />
      <rect x="106" y="65" width="3" height="4" fill="#222222" />
      <rect x="101" y="72" width="8" height="2" fill="#a5652f" />
    </g>
  </g>
);

const BricksScene = () => (
  <g>
    <rect x="88" y="96" width="20" height="12" fill="#e74c3c" />
    <rect x="108" y="96" width="20" height="12" fill="#4fc3f7" />
    <rect x="128" y="96" width="20" height="12" fill="#febc2e" />
    <rect x="98" y="84" width="20" height="12" fill="#28c840" />
    <rect x="118" y="84" width="20" height="12" fill="#9b59b6" />
    <rect x="108" y="72" width="20" height="12" fill="#ff8c42" />
    <rect className="drop-block" x="108" y="60" width="20" height="12" fill="#f1c40f" />
    <rect x="158" y="104" width="8" height="5" fill="#34495e" />
    <rect x="168" y="104" width="8" height="5" fill="#34495e" />
    <rect x="156" y="82" width="22" height="24" fill="#2ecc71" />
    <rect x="144" y="86" width="14" height="6" fill="#f1c27d" />
    <g className="kid-bob">
      <rect x="160" y="62" width="18" height="18" fill="#f1c27d" />
      <rect x="160" y="58" width="18" height="7" fill="#2f2f2f" />
      <rect x="165" y="69" width="3" height="4" fill="#222222" />
      <rect x="172" y="69" width="3" height="4" fill="#222222" />
      <rect x="167" y="76" width="7" height="2" fill="#a5652f" />
    </g>
  </g>
);

const TrampolineScene = () => (
  <g>
    <rect className="sparkle s2" x="60" y="30" width="5" height="5" fill="#ffffff" />
    <rect className="sparkle s4" x="180" y="36" width="5" height="5" fill="#ffffff" />
    <rect x="78" y="100" width="84" height="6" fill="#34495e" />
    <rect x="84" y="106" width="6" height="8" fill="#22222c" />
    <rect x="150" y="106" width="6" height="8" fill="#22222c" />
    <rect className="mat" x="82" y="95" width="76" height="5" fill="#4fc3f7" />
    <g className="bounce">
      <rect x="108" y="78" width="7" height="14" fill="#34495e" />
      <rect x="120" y="78" width="7" height="14" fill="#34495e" />
      <rect x="104" y="56" width="26" height="22" fill="#f1c40f" />
      <rect x="96" y="44" width="7" height="14" fill="#f1c40f" />
      <rect x="132" y="44" width="7" height="14" fill="#f1c40f" />
      <rect x="96" y="40" width="7" height="5" fill="#f1c27d" />
      <rect x="132" y="40" width="7" height="5" fill="#f1c27d" />
      <rect x="107" y="36" width="20" height="18" fill="#f1c27d" />
      <rect x="107" y="32" width="20" height="7" fill="#8b5a2b" />
      <rect x="112" y="43" width="3" height="4" fill="#222222" />
      <rect x="120" y="43" width="3" height="4" fill="#222222" />
      <rect x="114" y="50" width="8" height="3" fill="#7a4a21" />
    </g>
  </g>
);

export const ExpiredOverlay = () => (
  <g>
    <rect className="expired-tint" x="0" y="0" width="240" height="140" fill="#d81f26" opacity="0.55" />
    <rect x="116" y="44" width="8" height="26" fill="#ffffff" />
    <rect x="116" y="76" width="8" height="8" fill="#ffffff" />
  </g>
);

export const SceneView = ({ scene }: { scene: Scene }) => {
  switch (scene) {
    case "tv":
      return <TvScene />;
    case "games":
      return <GamesScene />;
    case "party":
      return <PartyScene />;
    case "swing":
      return <SwingScene />;
    case "skateboard":
      return <SkateboardScene />;
    case "soccer":
      return <SoccerScene />;
    case "boardgame":
      return <BoardGameScene />;
    case "bike":
      return <BikeScene />;
    case "reading":
      return <ReadingScene />;
    case "drawing":
      return <DrawingScene />;
    case "bricks":
      return <BricksScene />;
    case "trampoline":
      return <TrampolineScene />;
  }
};
