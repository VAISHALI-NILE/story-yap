// Ink drawings of objects, creatures and small scenes, on a 200×200 grid.
// Strokes inherit from the wrapping <svg> (ink colour, round caps, wobble
// filter). Fills use the palette; ACCENT follows the card's accent colour.

// Trig rounded to 4 decimals so server and browser render identical SVG.
const cos = (a) => Math.round(Math.cos(a) * 1e4) / 1e4;
const sin = (a) => Math.round(Math.sin(a) * 1e4) / 1e4;

const INK = "#25231F";
const PAPER = "#FAF7F0";
const ACCENT = "var(--ill-accent, #E8B94F)";
const SAGE = "#C5CE99";
const MUSTARD = "#E8B94F";
const TERRA = "#A94E43";
const DUSK = "#9DB3BF";
const STONE = "#A9A49A";
const HATCH = "url(#ll-hatch)";
const CROSS = "url(#ll-crosshatch)";
const DOTS = "url(#ll-dots)";

function rays(cx, cy, r1, r2, n, wavy = false) {
  return Array.from({ length: n }).map((_, i) => {
    const a = (i / n) * Math.PI * 2;
    const x1 = cx + cos(a) * r1;
    const y1 = cy + sin(a) * r1;
    const x2 = cx + cos(a) * r2;
    const y2 = cy + sin(a) * r2;
    if (!wavy) return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
    const mx = (x1 + x2) / 2 + cos(a + Math.PI / 2) * 6;
    const my = (y1 + y2) / 2 + sin(a + Math.PI / 2) * 6;
    return <path key={i} d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} />;
  });
}

const Sun = ({ cx = 100, cy = 100, r = 44, face = true }) => (
  <g>
    {rays(cx, cy, r + 8, r + 34, 14, true)}
    <circle cx={cx} cy={cy} r={r} fill={MUSTARD} />
    <circle cx={cx} cy={cy} r={r} fill="url(#ll-hatch-light)" />
    {face && (
      <g>
        <path d={`M${cx - 18} ${cy - 6} c 4 -5 10 -5 14 0 M${cx + 4} ${cy - 6} c 4 -5 10 -5 14 0`} />
        <path d={`M${cx - 12} ${cy + 14} c 8 8 16 8 24 0`} />
        <circle cx={cx - 22} cy={cy + 6} r="5" fill={TERRA} fillOpacity="0.35" stroke="none" />
        <circle cx={cx + 22} cy={cy + 6} r="5" fill={TERRA} fillOpacity="0.35" stroke="none" />
      </g>
    )}
  </g>
);

const Jar = ({ open = true }) => (
  <g>
    <ellipse cx="100" cy="184" rx="56" ry="8" fill={HATCH} stroke="none" />
    <path d="M74 40 L126 40 L122 56 C156 70 166 118 146 160 C140 172 128 180 100 180 C72 180 60 172 54 160 C34 118 44 70 78 56 Z" fill={TERRA} />
    <path d="M54 160 C34 118 44 70 78 56 L84 60 C60 80 54 120 70 170 Z" fill={HATCH} stroke="none" />
    <path d="M52 100 C84 110 116 110 148 100 M56 132 C86 140 114 140 144 132" />
    <path d="M70 118 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8" strokeWidth="2" />
    {open ? (
      <g>
        <path d="M70 30 C80 12 122 10 136 22 L132 34 C118 26 88 28 74 40 Z" fill={TERRA} transform="rotate(-18 100 30)" />
        {[["M96 34 C90 20 104 12 98 0", 0], ["M112 32 C124 18 116 8 130 0", 1], ["M84 36 C70 26 76 12 62 6", 2]].map(([d, i]) => (
          <path key={i} d={d} strokeDasharray="4 5" />
        ))}
        <circle cx="140" cy="10" r="3" fill={INK} />
        <circle cx="56" cy="16" r="2.5" fill={INK} />
      </g>
    ) : (
      <path d="M72 40 C80 30 120 30 128 40 Z" fill={TERRA} />
    )}
  </g>
);

const Fox = () => (
  <g>
    {/* tails fanned behind */}
    {[-78, -60, -42, -24, -6].map((rot, i) => (
      <g key={i} transform={`rotate(${rot} 104 176)`}>
        <path d="M104 176 C84 140 92 80 108 46 C128 84 130 140 104 176 Z" fill={i % 2 ? TERRA : MUSTARD} />
        <path d="M102 60 C104 54 106 50 108 46 C112 52 114 56 115 62 C110 65 106 65 102 60 Z" fill={PAPER} />
      </g>
    ))}
    {/* body */}
    <path d="M70 186 C60 150 66 120 82 106 L120 112 C132 132 132 168 122 186 Z" fill={PAPER} />
    <path d="M70 186 C64 160 66 130 80 112 C76 140 80 168 88 186 Z" fill={HATCH} stroke="none" />
    <path d="M90 186 L92 160 M110 186 L108 160" />
    {/* head */}
    <path d="M74 104 C64 92 66 78 76 70 L72 40 L92 62 C100 58 110 58 116 62 L134 40 L132 72 C142 80 142 94 132 104 L108 126 C105 129 101 129 98 126 Z" fill={PAPER} />
    <path d="M76 48 L84 62 M130 48 L122 62" strokeWidth="2" />
    <path d="M74 104 C84 100 92 104 98 112 L100 126 Z M132 104 C122 100 114 104 108 112 L106 126 Z" fill={MUSTARD} fillOpacity="0.6" stroke="none" />
    <path d="M88 86 C92 82 97 82 100 87 M106 87 C109 82 114 82 118 86" />
    <ellipse cx="103" cy="124" rx="4" ry="3" fill={INK} />
    <path d="M88 110 L92 106 M118 110 L114 106" stroke={TERRA} strokeWidth="2" />
    {/* fox-fire */}
    <path d="M36 60 c -8 -10 2 -22 8 -26 c -2 10 10 12 4 26 c -3 5 -9 5 -12 0 Z" fill={MUSTARD} />
    <path d="M170 92 c -6 -8 2 -16 6 -20 c -1 8 8 9 3 20 c -2 4 -7 4 -9 0 Z" fill={MUSTARD} />
  </g>
);

const Anubis = () => (
  <g>
    {/* collar */}
    <path d="M44 196 C50 166 70 150 92 150 L134 156 C152 162 164 178 168 196 Z" fill={MUSTARD} />
    <path d="M54 182 C84 168 120 168 160 184 M60 170 C86 158 116 158 148 170" />
    <path d="M70 196 L74 176 M96 196 L98 168 M122 196 L122 168 M146 196 L142 176" strokeWidth="2" />
    {/* head */}
    <path d="M90 152 C80 132 80 110 88 96 L78 22 L104 74 L112 70 L118 18 L132 80 C146 88 160 96 184 108 C190 112 188 120 182 122 L142 128 C134 136 126 146 118 152 Z" fill={INK} />
    <path d="M86 34 L98 70 M116 30 L120 70" stroke={MUSTARD} strokeWidth="3" />
    <path d="M128 92 C134 88 142 88 146 92 C140 96 134 96 128 92 Z" fill={PAPER} stroke={PAPER} />
    <circle cx="139" cy="92" r="1.8" fill={INK} stroke="none" />
    <path d="M148 92 L160 96" stroke={MUSTARD} strokeWidth="2" />
    <path d="M142 128 L172 124" stroke={PAPER} strokeWidth="1.5" />
  </g>
);

const Spider = () => (
  <g>
    {/* web */}
    <g strokeWidth="1.4" stroke="#786D60">
      {rays(100, 100, 0, 96, 8)}
      {[30, 52, 74, 94].map((r) => (
        <polygon
          key={r}
          points={Array.from({ length: 8 })
            .map((_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return `${100 + cos(a) * r},${100 + sin(a) * r}`;
            })
            .join(" ")}
        />
      ))}
    </g>
    {/* legs */}
    {[
      "M90 96 C70 80 60 60 40 58", "M90 102 C64 96 50 90 30 96", "M92 108 C70 116 56 130 42 146", "M96 112 C86 134 80 150 76 170",
      "M110 96 C130 80 140 60 160 58", "M110 102 C136 96 150 90 170 96", "M108 108 C130 116 144 130 158 146", "M104 112 C114 134 120 150 124 170",
    ].map((d, i) => (
      <path key={i} d={d} strokeWidth="4" />
    ))}
    <ellipse cx="100" cy="118" rx="20" ry="24" fill={MUSTARD} />
    <path d="M88 110 l24 0 M86 122 l28 0 M90 134 l20 0" strokeWidth="2" />
    <circle cx="100" cy="90" r="13" fill={INK} />
    <circle cx="95" cy="88" r="3" fill={PAPER} stroke="none" />
    <circle cx="105" cy="88" r="3" fill={PAPER} stroke="none" />
    <path d="M94 96 c 4 4 8 4 12 0" stroke={PAPER} strokeWidth="1.5" />
  </g>
);

const Hammer = () => (
  <g>
    <path d="M100 196 L100 96" strokeWidth="14" />
    <path d="M100 196 L100 96" strokeWidth="9" stroke="#786D60" />
    <path d="M94 120 L106 126 M94 136 L106 142 M94 152 L106 158 M94 168 L106 174" strokeWidth="2" />
    <path d="M42 40 L158 40 L166 60 L158 98 L42 98 L34 60 Z" fill={STONE} />
    <path d="M42 40 L158 40 L166 60 L158 98 L42 98 L34 60 Z" fill={HATCH} />
    <path d="M72 58 L72 80 M100 52 L100 86 M128 58 L128 80" strokeWidth="2" />
    <path d="M66 68 C80 60 90 76 100 68 C110 60 120 76 134 68" stroke={MUSTARD} strokeWidth="3" />
    <circle cx="100" cy="196" r="6" fill={MUSTARD} />
    {/* lightning doodles */}
    <path d="M20 20 L30 36 L22 38 L34 56" stroke={MUSTARD} strokeWidth="3" />
    <path d="M176 120 L186 134 L178 136 L190 152" stroke={MUSTARD} strokeWidth="3" />
  </g>
);

const MoonRabbit = () => (
  <g>
    <circle cx="100" cy="96" r="78" fill={PAPER} />
    <circle cx="100" cy="96" r="78" fill={DOTS} />
    <path d="M40 60 c 10 -4 18 4 14 12 M140 150 c 8 2 12 -6 6 -12 M150 50 c 6 4 4 12 -4 12" />
    {/* rabbit */}
    <path d="M70 150 C64 126 76 108 96 106 C104 104 112 108 116 112 L120 84 C120 72 132 72 130 86 L126 112 L134 90 C138 80 148 84 144 96 L132 120 C138 132 134 150 122 156 C108 162 82 162 70 150 Z" fill="#FFFFFF" />
    <circle cx="124" cy="122" r="2.4" fill={INK} />
    <circle cx="66" cy="142" r="8" fill="#FFFFFF" />
    {/* pestle and mortar */}
    <path d="M136 168 L176 168 L170 186 L142 186 Z" fill={TERRA} />
    <path d="M150 166 L172 120" strokeWidth="5" />
    <path d="M132 140 L156 150" strokeWidth="2" />
  </g>
);

const SerpentRing = () => (
  <g>
    <circle cx="100" cy="100" r="66" strokeWidth="20" />
    <circle cx="100" cy="100" r="66" strokeWidth="14" stroke={SAGE} />
    <circle cx="100" cy="100" r="66" strokeWidth="14" stroke={HATCH} strokeDasharray="6 8" />
    <path d="M150 54 C170 40 186 48 184 64 C182 76 168 80 156 74 Z" fill={SAGE} />
    <circle cx="170" cy="58" r="2.5" fill={INK} />
    <path d="M156 74 L150 82" strokeWidth="3" />
    {/* flames inside */}
    <path d="M70 150 C60 120 80 110 76 86 C92 100 96 80 92 64 C112 80 120 104 112 118 C122 112 128 104 128 92 C142 112 140 136 128 150 Z" fill={TERRA} />
    <path d="M86 150 C80 132 92 126 90 112 C100 120 104 112 102 104 C114 116 118 134 110 150 Z" fill={MUSTARD} />
  </g>
);

const TrojanHorse = () => (
  <g>
    <path d="M40 186 L170 186" strokeWidth="2" strokeDasharray="10 6" />
    {/* platform + wheels */}
    <rect x="34" y="152" width="132" height="14" fill={TERRA} />
    {[54, 92, 130, 156].map((x) => (
      <g key={x}>
        <circle cx={x} cy="176" r="10" fill={PAPER} />
        <circle cx={x} cy="176" r="2" fill={INK} />
      </g>
    ))}
    {/* legs */}
    {[56, 74, 120, 138].map((x) => (
      <rect key={x} x={x} y="112" width="12" height="40" fill={MUSTARD} />
    ))}
    {/* body */}
    <path d="M44 74 L146 74 C154 74 158 82 158 90 L158 112 L44 112 C38 112 36 104 36 96 L36 84 C36 78 40 74 44 74 Z" fill={MUSTARD} />
    <path d="M40 86 L158 86 M40 99 L158 99" strokeWidth="1.6" />
    <path d="M70 74 L70 112 M100 74 L100 112 M130 74 L130 112" strokeWidth="1.4" />
    <rect x="86" y="90" width="24" height="16" fill={HATCH} />
    {/* neck + head */}
    <path d="M126 76 L144 40 L170 34 L186 50 L178 58 L160 56 L156 80 Z" fill={MUSTARD} />
    <path d="M146 40 L142 26 L156 36" fill={MUSTARD} />
    <circle cx="162" cy="44" r="2.5" fill={INK} />
    <path d="M144 44 L136 54 L142 58 L132 66 L138 70 L128 76" stroke={TERRA} strokeWidth="3" />
    <path d="M36 82 C20 90 18 110 26 120" strokeWidth="4" />
  </g>
);

const Temple = () => (
  <g>
    <path d="M20 66 L100 22 L180 66 Z" fill={DUSK} />
    <path d="M58 56 L100 34 L142 56 Z" fill={HATCH} />
    <rect x="22" y="66" width="156" height="14" fill={PAPER} />
    {[34, 62, 90, 118, 146].map((x) => (
      <g key={x}>
        <rect x={x} y="80" width="20" height="88" fill={PAPER} />
        <path d={`M${x + 6} 84 L${x + 6} 164 M${x + 14} 84 L${x + 14} 164`} strokeWidth="1.2" />
      </g>
    ))}
    <rect x="16" y="168" width="168" height="10" fill={PAPER} />
    <rect x="8" y="178" width="184" height="10" fill={STONE} />
  </g>
);

const GorgonMask = () => (
  <g>
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      const x = 100 + cos(a) * 64;
      const y = 100 + sin(a) * 64;
      const x2 = 100 + cos(a + 0.25) * 90;
      const y2 = 100 + sin(a + 0.25) * 90;
      return (
        <g key={i}>
          <path d={`M${x} ${y} Q${(x + x2) / 2 + 10} ${(y + y2) / 2 - 10} ${x2} ${y2}`} strokeWidth="6" />
          <path d={`M${x} ${y} Q${(x + x2) / 2 + 10} ${(y + y2) / 2 - 10} ${x2} ${y2}`} strokeWidth="3" stroke={SAGE} />
          <circle cx={x2} cy={y2} r="4.5" fill={SAGE} />
        </g>
      );
    })}
    <circle cx="100" cy="100" r="62" fill={SAGE} />
    <circle cx="100" cy="100" r="62" fill="url(#ll-hatch-light)" />
    <circle cx="76" cy="86" r="13" fill={PAPER} />
    <circle cx="124" cy="86" r="13" fill={PAPER} />
    <circle cx="76" cy="86" r="5" fill={INK} />
    <circle cx="124" cy="86" r="5" fill={INK} />
    <path d="M62 68 L88 74 M138 68 L112 74" strokeWidth="3" />
    <path d="M94 96 L92 110 L108 110 L106 96" />
    <path d="M64 124 C80 144 120 144 136 124 C122 130 78 130 64 124 Z" fill={PAPER} />
    <path d="M86 132 C92 150 108 150 114 132" fill={TERRA} />
    <path d="M72 126 L74 138 M128 126 L126 138" strokeWidth="3" />
  </g>
);

const BrokenBow = () => (
  <g>
    <path d="M60 20 C20 60 22 90 52 100" strokeWidth="6" />
    <path d="M70 110 C112 130 130 160 140 186" strokeWidth="6" />
    <path d="M60 20 L76 54 M140 186 L110 150" strokeWidth="1.5" strokeDasharray="3 4" />
    <path d="M48 96 L58 104 M64 104 L74 114" stroke={TERRA} strokeWidth="3" />
    <path d="M120 40 L176 96" strokeWidth="3" />
    <path d="M120 40 L112 30 M120 40 L110 44" strokeWidth="3" />
    <path d="M176 96 L188 92 L184 104 Z" fill={INK} />
    <path d="M150 30 l6 6 m0 -6 l-6 6 M30 160 l8 8 m0 -8 l-8 8" stroke={TERRA} strokeWidth="2.5" />
  </g>
);

const Bow = () => (
  <g>
    <path d="M70 14 C150 50 150 150 70 186" strokeWidth="7" />
    <path d="M70 14 C150 50 150 150 70 186" strokeWidth="3" stroke={MUSTARD} />
    <path d="M70 14 L70 186" strokeWidth="1.4" />
    <path d="M30 100 L172 100" strokeWidth="3" />
    <path d="M172 100 L160 92 L160 108 Z" fill={INK} />
    <path d="M30 100 L22 92 M30 100 L22 108 M38 100 L30 92 M38 100 L30 108" stroke={TERRA} strokeWidth="2.5" />
    <rect x="120" y="90" width="10" height="20" fill={TERRA} />
  </g>
);

const BirdTarget = () => (
  <g>
    <path d="M20 150 C60 140 90 150 130 136 L190 130" strokeWidth="6" />
    <path d="M60 145 L40 120 M110 141 L124 112" strokeWidth="3" />
    <ellipse cx="40" cy="116" rx="12" ry="6" fill={SAGE} transform="rotate(-30 40 116)" />
    <ellipse cx="126" cy="108" rx="12" ry="6" fill={SAGE} transform="rotate(30 126 108)" />
    <path d="M70 120 C64 92 84 70 110 72 C120 60 140 60 146 72 L164 76 L146 84 C150 104 134 122 110 124 L70 120 Z" fill={MUSTARD} />
    <path d="M70 120 L46 132 L58 112" fill={MUSTARD} />
    <path d="M90 92 C100 100 116 100 126 92" />
    <circle cx="136" cy="74" r="7" fill={PAPER} />
    <circle cx="136" cy="74" r="3" fill={INK} />
    <circle cx="136" cy="74" r="14" stroke={TERRA} strokeDasharray="4 4" strokeWidth="2" />
    <path d="M112 124 L110 136 M98 124 L98 138" strokeWidth="2" />
  </g>
);

const EyeTarget = () => (
  <g>
    <circle cx="110" cy="100" r="70" fill={PAPER} />
    <circle cx="110" cy="100" r="52" fill={SAGE} />
    <circle cx="110" cy="100" r="34" fill={PAPER} />
    <path d="M86 100 C96 84 124 84 134 100 C124 116 96 116 86 100 Z" fill={MUSTARD} />
    <circle cx="110" cy="100" r="7" fill={INK} />
    <path d="M10 104 L104 100" strokeWidth="3" />
    <path d="M10 104 L2 96 M10 104 L2 112 M18 104 L10 96 M18 104 L10 112" stroke={TERRA} strokeWidth="2.5" />
    <path d="M150 40 l10 -10 M164 54 l14 -4 M160 150 l12 10" stroke={TERRA} strokeWidth="2.5" />
  </g>
);

const Tree = () => (
  <g>
    <path d="M92 196 C96 160 94 130 86 110 L114 110 C106 130 104 160 108 196 Z" fill={PAPER} />
    <path d="M92 196 C96 160 94 130 86 110 L96 110 C100 140 100 170 100 196 Z" fill={HATCH} stroke="none" />
    <path d="M100 120 C80 104 60 104 50 90 M100 120 C120 100 140 104 152 88" strokeWidth="3" />
    <path d="M30 96 C14 70 36 40 64 46 C70 22 112 12 130 32 C156 26 186 52 172 82 C190 102 164 128 140 116 C122 132 88 130 76 118 C52 128 24 118 30 96 Z" fill={SAGE} />
    <path d="M30 96 C14 70 36 40 64 46 C60 70 70 96 76 118 C52 128 24 118 30 96 Z" fill="url(#ll-hatch-light)" stroke="none" />
    {[[60, 70], [100, 50], [140, 70], [120, 96], [80, 96]].map(([x, y], i) => (
      <path key={i} d={`M${x - 6} ${y} c 4 -6 8 -6 12 0`} />
    ))}
  </g>
);

const WorldTree = () => (
  <g>
    <path d="M90 150 C94 120 92 100 84 84 L116 84 C108 100 106 120 110 150 Z" fill={PAPER} />
    <path d="M90 150 C70 160 40 166 20 190 M100 150 C100 170 96 182 100 196 M110 150 C130 160 160 166 180 190" strokeWidth="3" />
    <path d="M60 176 C40 180 30 194 30 196 M150 176 C164 182 172 192 174 196" strokeWidth="2" />
    <path d="M100 90 C80 70 50 72 34 56 M100 90 C122 70 150 70 168 54 M100 84 C100 60 96 40 100 20" strokeWidth="3" />
    <path d="M18 60 C10 30 50 8 72 22 C86 2 120 2 132 22 C156 8 192 30 182 60 C196 80 160 96 140 84 C120 100 80 100 62 86 C40 98 8 84 18 60 Z" fill={SAGE} fillOpacity="0.9" />
    <path d="M18 60 C10 30 50 8 72 22 C66 44 60 70 62 86 C40 98 8 84 18 60 Z" fill="url(#ll-hatch-light)" stroke="none" />
    <circle cx="100" cy="190" r="3" fill={INK} />
    <path d="M148 30 c 6 -6 14 -4 16 2" />
    <path d="M40 44 l4 -6 l4 6" />
  </g>
);

const Torii = () => (
  <g>
    <path d="M14 42 C60 52 140 52 186 42 L182 58 C140 64 60 64 18 58 Z" fill={TERRA} />
    <rect x="34" y="74" width="132" height="12" fill={TERRA} />
    <rect x="48" y="58" width="14" height="136" fill={TERRA} />
    <rect x="138" y="58" width="14" height="136" fill={TERRA} />
    <rect x="94" y="62" width="12" height="16" fill={PAPER} />
    <path d="M48 120 L62 120 M138 120 L152 120" strokeWidth="1.5" />
    <path d="M40 194 L70 194 M130 194 L160 194" strokeWidth="4" />
    <circle cx="160" cy="22" r="10" fill={MUSTARD} />
  </g>
);

const Mirror = () => (
  <g>
    {rays(100, 92, 68, 92, 16)}
    <circle cx="100" cy="92" r="62" fill={MUSTARD} />
    <circle cx="100" cy="92" r="48" fill={PAPER} />
    <path d="M70 76 C78 60 94 54 108 56" stroke={MUSTARD} strokeWidth="5" />
    <path d="M78 96 C84 80 96 74 106 76" stroke={MUSTARD} strokeWidth="3" />
    <path d="M86 154 L114 154 L120 190 L80 190 Z" fill={TERRA} />
  </g>
);

const Cave = () => (
  <g>
    <path d="M6 190 C10 120 40 40 100 30 C160 40 190 120 194 190 Z" fill={STONE} />
    <path d="M6 190 C10 120 40 40 100 30 C160 40 190 120 194 190 Z" fill={CROSS} />
    <path d="M56 190 C58 140 76 96 100 92 C124 96 142 140 144 190 Z" fill={INK} />
    <path d="M100 92 L100 190" stroke={MUSTARD} strokeWidth="3" strokeDasharray="2 6" />
    <path d="M40 76 C70 64 130 64 160 76" strokeWidth="4" />
    {[64, 86, 108, 130].map((x) => (
      <path key={x} d={`M${x} 70 l-4 14 l8 0 Z`} fill={PAPER} />
    ))}
    <path d="M90 128 C96 120 104 120 110 128" stroke={MUSTARD} strokeWidth="3" />
  </g>
);

const Rooster = () => (
  <g>
    <path d="M60 170 C40 130 56 90 90 86 C96 60 120 44 136 56 L152 60 L140 70 C150 90 140 120 130 130 C150 150 140 176 110 180 C90 182 70 180 60 170 Z" fill={PAPER} />
    <path d="M60 170 C30 150 20 110 36 80 C40 110 50 130 70 140 C40 130 30 110 40 96" fill={TERRA} />
    <path d="M44 74 C30 90 30 130 50 160" stroke={SAGE} strokeWidth="6" />
    <path d="M124 48 C126 34 134 30 138 38 C142 28 152 32 150 44 C156 42 160 50 152 56" fill={TERRA} />
    <path d="M140 72 C146 80 144 88 136 86" fill={TERRA} />
    <circle cx="136" cy="62" r="3" fill={INK} />
    <path d="M100 180 L96 196 M118 180 L122 196 M90 196 L104 196 M114 196 L130 196" strokeWidth="3" />
    <path d="M160 30 c 10 -4 18 2 22 10 M164 46 c 8 0 14 6 14 12" strokeWidth="2" />
    <path d="M80 120 C90 130 110 132 120 124" />
  </g>
);

const Scale = () => (
  <g>
    <path d="M100 26 L100 180" strokeWidth="5" />
    <path d="M70 186 L130 186 L120 176 L80 176 Z" fill={MUSTARD} />
    <path d="M30 56 L170 46" strokeWidth="4" />
    <circle cx="100" cy="50" r="7" fill={MUSTARD} />
    <path d="M30 56 L14 110 M30 56 L46 110 M170 46 L154 100 M170 46 L186 100" strokeWidth="1.5" />
    <path d="M10 110 C14 126 46 126 50 110 Z" fill={MUSTARD} />
    <path d="M150 100 C154 116 186 116 190 100 Z" fill={MUSTARD} />
    <path d="M24 108 C20 96 30 90 34 96 C42 88 46 102 40 108 Z" fill={TERRA} />
    <path d="M168 98 C160 80 168 60 176 56 C176 72 182 84 172 98" fill={PAPER} />
    <path d="M176 56 L170 98" strokeWidth="1.2" />
  </g>
);

const Scroll = () => (
  <g>
    <path d="M40 40 L160 40 L160 160 L40 160 Z" fill={PAPER} />
    <path d="M40 40 C30 40 30 58 40 58 L40 40 M160 160 C170 160 170 142 160 142" fill={MUSTARD} />
    <rect x="28" y="30" width="14" height="140" rx="7" fill={MUSTARD} />
    <rect x="158" y="30" width="14" height="140" rx="7" fill={MUSTARD} />
    {[64, 82, 100, 118, 136].map((y) => (
      <path key={y} d={`M56 ${y} L${112 + (y % 3) * 10} ${y}`} strokeWidth="2" />
    ))}
    <path d="M120 120 C130 112 140 112 146 118" stroke={TERRA} strokeWidth="3" />
    {/* ibis head of Thoth as a little stamp */}
    <circle cx="136" cy="72" r="12" fill={SAGE} />
    <path d="M136 66 C142 66 144 72 140 76 C150 84 152 92 154 96" strokeWidth="2" />
  </g>
);

const Lotus = () => (
  <g>
    <path d="M20 170 C60 160 140 160 180 170" stroke={DUSK} strokeWidth="5" />
    {[-60, -30, 0, 30, 60].map((r, i) => (
      <path key={i} transform={`rotate(${r} 100 160)`} d="M100 160 C80 120 88 80 100 56 C112 80 120 120 100 160 Z" fill={i === 2 ? TERRA : PAPER} />
    ))}
    <path d="M100 160 C86 130 90 100 100 84" strokeWidth="1.2" />
    <ellipse cx="100" cy="166" rx="40" ry="8" fill={SAGE} />
  </g>
);

const Swirls = () => (
  <g>
    {[[50, 60, 26], [130, 50, 20], [150, 130, 28], [64, 140, 22], [100, 100, 14]].map(([x, y, r], i) => (
      <path
        key={i}
        d={`M${x} ${y} m -${r} 0 a ${r} ${r} 0 1 1 ${r * 2} 0 a ${r * 0.7} ${r * 0.7} 0 1 1 -${r * 1.4} 0 a ${r * 0.4} ${r * 0.4} 0 1 1 ${r * 0.8} 0`}
        stroke={i % 2 ? TERRA : INK}
        strokeWidth="3"
      />
    ))}
    <path d="M20 20 l8 8 m0 -8 l-8 8 M176 180 l8 8 m0 -8 l-8 8 M180 20 l6 6 m0 -6 l-6 6" strokeWidth="2.5" />
  </g>
);

const JarVsBox = () => (
  <g>
    <g transform="translate(-14 6) scale(0.62)">
      <Jar open={false} />
    </g>
    <g transform="translate(108 92)">
      <path d="M0 22 L68 22 L68 74 L0 74 Z" fill={MUSTARD} />
      <path d="M-4 22 L8 4 L76 4 L72 22 Z" fill={MUSTARD} />
      <path d="M8 40 L60 40 M8 56 L60 56" strokeWidth="1.5" />
      <path d="M28 22 L28 32 L40 32 L40 22" />
    </g>
    <path d="M104 40 C120 30 140 40 150 62" strokeDasharray="4 5" />
    <path d="M150 62 L142 56 M150 62 L152 52" />
    <path d="M100 180 L100 40" strokeWidth="1.5" strokeDasharray="2 7" />
  </g>
);

const HeelArrow = () => (
  <g>
    {/* foot, side view */}
    <path d="M60 20 L60 118 C60 140 46 150 40 164 C36 178 48 186 70 186 L176 186 C190 186 192 172 180 166 C164 158 140 156 120 150 C104 146 98 130 98 110 L98 20 Z" fill={PAPER} />
    <path d="M60 20 L60 118 C60 140 46 150 40 164 C36 178 48 186 70 186 L80 186 C64 176 66 150 74 130 C76 110 74 60 72 20 Z" fill={HATCH} stroke="none" />
    <path d="M150 178 l0 8 M162 176 l0 10 M172 174 l0 10" strokeWidth="1.5" />
    {/* arrow hitting heel */}
    <path d="M10 108 L48 160" strokeWidth="3" />
    <path d="M48 160 L36 154 M48 160 L46 148" strokeWidth="3" />
    <path d="M10 108 L4 96 M10 108 L-2 106 M16 116 L10 104 M16 116 L4 114" stroke={TERRA} strokeWidth="2.5" />
    <circle cx="50" cy="164" r="12" stroke={TERRA} strokeWidth="2" strokeDasharray="3 4" />
    <path d="M60 50 L98 50" strokeWidth="1.5" strokeDasharray="4 4" />
  </g>
);

const RiverDip = () => (
  <g>
    <path d="M0 120 C30 104 50 136 80 120 C110 104 130 136 160 120 C180 110 200 116 200 116 L200 200 L0 200 Z" fill={DUSK} />
    <path d="M0 120 C30 104 50 136 80 120 C110 104 130 136 160 120 C180 110 200 116 200 116 L200 200 L0 200 Z" fill="url(#ll-hatch-light)" />
    {/* hand holding a tiny foot */}
    <path d="M150 20 C140 40 128 54 116 62 L104 58 C98 56 94 62 100 66 L112 72 C120 76 134 70 142 60 C152 48 160 34 164 22" fill={PAPER} />
    <path d="M100 66 C96 80 96 100 100 118" strokeWidth="2" />
    <ellipse cx="102" cy="70" rx="8" ry="6" fill={PAPER} />
    <path d="M94 72 C84 90 86 118 100 140 C112 120 112 90 106 74 Z" fill={PAPER} />
    <circle cx="102" cy="68" r="9" stroke={TERRA} strokeDasharray="3 3" strokeWidth="2" />
    <path d="M30 150 c 10 -6 20 6 30 0 M120 166 c 10 -6 20 6 30 0" />
  </g>
);

const SeaSerpents = () => (
  <g>
    <path d="M0 150 C30 136 50 164 80 150 C110 136 130 164 160 150 C180 142 200 146 200 146 L200 200 L0 200 Z" fill={DUSK} />
    {[[40, 1], [130, -1]].map(([x, dir], i) => (
      <g key={i}>
        <path d={`M${x} 160 C${x} 120 ${x + 30 * dir} 120 ${x + 30 * dir} 90 C${x + 30 * dir} 60 ${x} 50 ${x + 10 * dir} 36`} strokeWidth="14" />
        <path d={`M${x} 160 C${x} 120 ${x + 30 * dir} 120 ${x + 30 * dir} 90 C${x + 30 * dir} 60 ${x} 50 ${x + 10 * dir} 36`} strokeWidth="9" stroke={SAGE} />
        <ellipse cx={x + 14 * dir} cy="32" rx="14" ry="9" fill={SAGE} />
        <circle cx={x + 18 * dir} cy="29" r="2" fill={INK} />
        <path d={`M${x + 28 * dir} 34 l ${10 * dir} -3 m ${-10 * dir} 3 l ${10 * dir} 4`} stroke={TERRA} strokeWidth="2" />
      </g>
    ))}
  </g>
);

const CityGate = () => (
  <g>
    <rect x="10" y="60" width="180" height="130" fill={STONE} />
    <rect x="10" y="60" width="180" height="130" fill={CROSS} />
    {[10, 40, 70, 100, 130, 160].map((x) => (
      <rect key={x} x={x} y="44" width="20" height="16" fill={STONE} />
    ))}
    <path d="M64 190 L64 120 C64 96 136 96 136 120 L136 190 Z" fill={INK} />
    <path d="M70 190 L70 124 C72 106 100 104 100 104 L100 190 Z" fill={MUSTARD} transform="rotate(-8 70 190)" />
    <path d="M100 190 L100 104 C100 104 128 106 130 124 L130 190 Z" fill={MUSTARD} transform="rotate(8 130 190)" />
    <path d="M30 20 L36 32 M170 18 L164 30 M100 10 L100 24" stroke={TERRA} strokeWidth="3" />
    <circle cx="160" cy="80" r="8" fill={MUSTARD} />
  </g>
);

const SerpentBowl = () => (
  <g>
    <path d="M20 30 C60 20 80 50 120 40 C150 32 160 60 180 56" strokeWidth="12" />
    <path d="M20 30 C60 20 80 50 120 40 C150 32 160 60 180 56" strokeWidth="7" stroke={SAGE} />
    <ellipse cx="180" cy="62" rx="12" ry="9" fill={SAGE} />
    <path d="M176 72 C176 84 172 92 170 98" stroke={SAGE} strokeWidth="2" />
    <path d="M170 98 c -3 6 3 10 5 4" fill={SAGE} />
    <path d="M120 120 C120 150 180 150 180 120 Z" fill={MUSTARD} />
    <path d="M118 120 L182 120" strokeWidth="3" />
    <path d="M150 150 L150 190 M120 190 L180 190" strokeWidth="3" />
    <path d="M10 170 C40 150 60 190 100 176" strokeWidth="5" strokeDasharray="1 9" />
    <path d="M14 196 L40 150 M60 196 L80 150" stroke={TERRA} strokeWidth="2" />
  </g>
);

const Mistletoe = () => (
  <g>
    <path d="M100 10 L100 60 M100 60 C80 80 70 110 60 130 M100 60 C120 80 130 110 140 130 M100 60 L100 140" strokeWidth="3" />
    {[[70, 100, -40], [130, 100, 40], [86, 80, -20], [114, 80, 20], [62, 130, -60], [138, 130, 60], [100, 120, 0]].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx="16" ry="8" transform={`rotate(${r} ${x} ${y})`} fill={SAGE} />
    ))}
    {[[92, 140], [104, 146], [100, 134], [56, 140], [146, 140]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="5" fill={PAPER} />
    ))}
    <path d="M150 170 L60 180" strokeWidth="3" />
    <path d="M60 180 L72 172 M60 180 L70 188" strokeWidth="3" />
  </g>
);

const Crown = () => (
  <g>
    <path d="M30 150 L22 62 L66 102 L100 40 L134 102 L178 62 L170 150 Z" fill={MUSTARD} />
    <path d="M30 150 L22 62 L66 102 L60 150 Z" fill={HATCH} stroke="none" />
    <rect x="26" y="150" width="148" height="22" fill={MUSTARD} />
    {[60, 100, 140].map((x) => (
      <circle key={x} cx={x} cy="161" r="6" fill={TERRA} />
    ))}
    <circle cx="100" cy="38" r="8" fill={TERRA} />
    <circle cx="22" cy="58" r="6" fill={TERRA} />
    <circle cx="178" cy="58" r="6" fill={TERRA} />
    <path d="M10 20 l6 10 M190 20 l-6 10 M100 6 l0 10" strokeWidth="2.5" />
  </g>
);

const ChariotWheel = () => (
  <g>
    <path d="M0 140 C40 130 60 150 100 140 C140 130 160 150 200 140 L200 200 L0 200 Z" fill="#786D60" />
    <path d="M0 140 C40 130 60 150 100 140 C140 130 160 150 200 140 L200 200 L0 200 Z" fill={CROSS} />
    <g>
      <circle cx="100" cy="108" r="70" fill="none" strokeWidth="10" />
      <circle cx="100" cy="108" r="70" fill="none" strokeWidth="5" stroke={MUSTARD} />
      {rays(100, 108, 12, 66, 12)}
      <circle cx="100" cy="108" r="12" fill={MUSTARD} />
    </g>
    <path d="M0 140 C40 130 60 150 100 140 C140 130 160 150 200 140" strokeWidth="3" />
    <path d="M0 152 C40 142 60 162 100 152 C140 142 160 162 200 152 L200 200 L0 200 Z" fill="#786D60" />
    <path d="M0 152 C40 142 60 162 100 152 C140 142 160 162 200 152" />
    <path d="M30 176 c 6 -4 12 4 18 0 M130 182 c 6 -4 12 4 18 0" />
  </g>
);

const Bee = () => (
  <g>
    <path d="M10 170 C40 150 100 150 190 170" strokeWidth="3" />
    <path d="M10 170 C40 150 100 150 190 170 L190 200 L10 200 Z" fill={PAPER} />
    <path d="M10 170 C40 150 100 150 190 170 L190 200 L10 200 Z" fill="url(#ll-hatch-light)" />
    <ellipse cx="100" cy="100" rx="34" ry="24" fill={MUSTARD} />
    <path d="M86 78 C82 90 82 110 86 122 M104 76 C100 90 100 110 104 124" strokeWidth="6" />
    <ellipse cx="80" cy="66" rx="18" ry="11" fill={PAPER} transform="rotate(-30 80 66)" />
    <ellipse cx="104" cy="62" rx="18" ry="11" fill={PAPER} transform="rotate(20 104 62)" />
    <circle cx="134" cy="96" r="12" fill={INK} />
    <path d="M140 86 C146 76 152 74 156 76 M144 90 C152 84 158 84 162 88" />
    <path d="M66 104 L54 108" strokeWidth="3" />
    <path d="M100 124 L100 156" stroke={TERRA} strokeWidth="2.5" strokeDasharray="3 4" />
    <path d="M30 40 c 10 -10 20 0 30 -10 M150 30 c 10 -10 20 0 30 -10" strokeDasharray="2 5" />
  </g>
);

const ThreeKami = () => (
  <g>
    <Sun cx={44} cy={100} r={24} face={false} />
    <g transform="translate(100 100)">
      <path d="M-4 -30 C-30 -24 -34 20 -4 30 C-20 18 -20 -18 -4 -30 Z" fill={PAPER} />
      <path d="M-4 -30 C-30 -24 -34 20 -4 30 C-20 18 -20 -18 -4 -30 Z" fill={DOTS} />
    </g>
    <g transform="translate(160 100)">
      <path d="M-28 10 C-36 10 -36 -6 -24 -6 C-22 -20 -4 -22 0 -12 C8 -20 24 -14 22 -2 C32 0 32 12 22 12 Z" fill={DUSK} />
      <path d="M-14 18 L-20 32 M0 18 L-6 34 M14 18 L8 32" strokeWidth="2.5" />
      <path d="M4 20 L-4 34 L4 34 L-4 48" stroke={MUSTARD} strokeWidth="3" />
    </g>
    <path d="M70 150 C80 160 120 160 130 150" strokeDasharray="3 5" />
  </g>
);

const TenSuns = () => (
  <g>
    {[[40, 40], [100, 30], [160, 44], [24, 100], [76, 90], [130, 96], [180, 104], [50, 156], [110, 150], [166, 160]].map(([x, y], i) => (
      <g key={i}>
        {rays(x, y, 16, 24, 8)}
        <circle cx={x} cy={y} r="14" fill={i === 4 ? MUSTARD : TERRA} />
        {i !== 4 && <path d={`M${x - 6} ${y - 2} l4 0 M${x + 2} ${y - 2} l4 0 M${x - 4} ${y + 6} c 3 -3 5 -3 8 0`} strokeWidth="1.8" />}
      </g>
    ))}
  </g>
);

const Elixir = () => (
  <g>
    {rays(100, 110, 54, 70, 12)}
    <path d="M84 40 L116 40 L114 60 C140 70 148 110 134 140 C126 156 74 156 66 140 C52 110 60 70 86 60 Z" fill={PAPER} />
    <path d="M70 110 C80 100 120 100 130 110 C130 136 120 150 100 150 C80 150 70 136 70 110 Z" fill={SAGE} />
    <rect x="80" y="26" width="40" height="16" rx="4" fill={TERRA} />
    <circle cx="100" cy="126" r="8" fill={MUSTARD} />
    <path d="M88 86 C92 80 98 78 104 80" strokeWidth="2" />
  </g>
);

const Archer = () => (
  <g>
    <path d="M60 196 L84 120 L104 196" strokeWidth="5" />
    <path d="M84 120 L84 70" strokeWidth="6" />
    <circle cx="84" cy="52" r="16" fill={PAPER} />
    <circle cx="80" cy="38" r="8" fill={CROSS} />
    <path d="M84 84 L140 60 M84 84 L120 96" strokeWidth="5" />
    <path d="M140 10 C176 40 176 100 140 130" strokeWidth="5" />
    <path d="M140 10 L120 96 L140 130" strokeWidth="1.2" />
    <path d="M120 96 L190 30" strokeWidth="3" />
    <circle cx="186" cy="20" r="12" fill={TERRA} />
  </g>
);

const CrowdKami = () => (
  <g>
    {[[20, 120, 0.42], [70, 100, 0.48], [124, 116, 0.44], [40, 60, 0.36], [110, 54, 0.38], [156, 72, 0.34]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <circle cx="50" cy="40" r="34" fill={i % 2 ? PAPER : SAGE} />
        <path d="M30 34 c 4 -4 8 -4 12 0 M58 34 c 4 -4 8 -4 12 0" strokeWidth="4" />
        <path d={i % 3 ? "M36 56 c 8 6 20 6 28 0" : "M38 54 l24 0"} strokeWidth="4" />
        <path d="M10 120 C14 90 30 76 50 76 C70 76 86 90 90 120 Z" fill={i % 2 ? MUSTARD : TERRA} />
      </g>
    ))}
    <path d="M10 190 C60 180 140 180 190 190" stroke={DUSK} strokeWidth="5" />
  </g>
);

const SakakiMirror = () => (
  <g>
    <path d="M100 196 L100 30" strokeWidth="5" />
    {[[70, 50, -30], [130, 46, 30], [74, 90, -40], [128, 86, 40], [80, 130, -30], [122, 126, 30]].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx="22" ry="9" transform={`rotate(${r} ${x} ${y})`} fill={SAGE} />
    ))}
    <circle cx="100" cy="80" r="26" fill={MUSTARD} />
    <circle cx="100" cy="80" r="18" fill={PAPER} />
    <path d="M84 120 C90 140 110 140 116 120" strokeDasharray="1 7" strokeWidth="5" stroke={TERRA} />
    <path d="M60 160 C80 176 120 176 140 160" strokeDasharray="1 7" strokeWidth="5" stroke={DUSK} />
    <path d="M40 30 c 6 -6 14 -4 16 2 M150 160 l14 -10" strokeWidth="2" />
  </g>
);

const Python = () => (
  <g>
    <path d="M20 40 L190 30" strokeWidth="6" />
    <path d="M20 40 L190 30" strokeWidth="3" stroke={SAGE} />
    <path d="M190 30 L170 24 M190 30 L172 40" stroke={SAGE} strokeWidth="5" />
    <path d="M30 60 C60 50 90 70 120 60 C150 50 170 66 186 60" strokeWidth="18" />
    <path d="M30 60 C60 50 90 70 120 60 C150 50 170 66 186 60" strokeWidth="13" stroke={MUSTARD} />
    <path d="M30 60 C60 50 90 70 120 60 C150 50 170 66 186 60" strokeWidth="13" stroke={HATCH} strokeDasharray="4 10" />
    <ellipse cx="22" cy="62" rx="12" ry="9" fill={MUSTARD} />
    <circle cx="18" cy="58" r="2" fill={INK} />
    {[50, 100, 150].map((x) => (
      <path key={x} d={`M${x} 26 L${x - 4} 76 M${x + 6} 26 L${x + 2} 76`} stroke={TERRA} strokeWidth="2.5" />
    ))}
    <path d="M90 120 C80 110 70 120 76 130 C66 140 80 156 92 148 C100 160 120 156 118 142 C130 136 124 118 110 120 C108 108 92 108 90 120 Z" fill={INK} />
    <path d="M60 110 L80 124 M60 150 L80 140 M140 110 L120 124 M140 150 L120 140 M70 96 L86 116 M130 96 L114 116" strokeWidth="3" />
    <circle cx="96" cy="128" r="2.5" fill={PAPER} stroke="none" />
    <circle cx="106" cy="128" r="2.5" fill={PAPER} stroke="none" />
  </g>
);

const Pit = () => (
  <g>
    <path d="M0 80 L200 80 L200 200 L0 200 Z" fill="#786D60" />
    <path d="M0 80 L200 80 L200 200 L0 200 Z" fill={CROSS} />
    <path d="M40 80 C40 160 160 160 160 80 Z" fill={INK} />
    <path d="M40 80 L160 80" strokeWidth="4" />
    {[52, 72, 92, 112, 132, 148].map((x, i) => (
      <path key={x} d={`M${x} 78 L${x + 10} ${60 - (i % 2) * 8}`} stroke={SAGE} strokeWidth="3" />
    ))}
    <path d="M80 130 C80 120 90 116 100 118 C110 116 120 120 120 130" stroke={MUSTARD} strokeWidth="3" />
    <circle cx="92" cy="126" r="2.5" fill={MUSTARD} stroke="none" />
    <circle cx="108" cy="126" r="2.5" fill={MUSTARD} stroke="none" />
    {[[30, 40], [170, 30], [100, 20]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y} l4 6 l4 -6`} />
    ))}
  </g>
);

const Gourd = () => (
  <g>
    <path d="M90 30 L110 30 L110 52 C140 60 150 90 140 110 C164 124 168 164 140 182 C120 196 80 196 60 182 C32 164 36 124 60 110 C50 90 60 60 90 52 Z" fill={MUSTARD} />
    <path d="M60 110 C50 90 60 60 90 52 L92 60 C76 70 70 90 74 108 C50 130 52 164 76 186 C54 180 32 164 46 130 Z" fill={HATCH} stroke="none" />
    <path d="M84 24 L116 24" strokeWidth="5" />
    {[[30, 40], [160, 50], [40, 90], [170, 100], [20, 150], [180, 160]].map(([x, y], i) => (
      <g key={i}>
        <ellipse cx={x} cy={y} rx="6" ry="4" fill={MUSTARD} />
        <path d={`M${x - 2} ${y - 2} l -4 -6 M${x + 2} ${y - 2} l 4 -6`} strokeWidth="1.5" />
        <path d={`M${x - 6} ${y} l -6 0`} strokeWidth="1.5" />
      </g>
    ))}
    <path d="M130 10 l-4 12 M150 16 l-4 12 M110 4 l-4 12" stroke={DUSK} strokeWidth="2.5" />
  </g>
);

const GumDoll = () => (
  <g>
    <path d="M70 196 L80 120 L120 120 L130 196 Z" fill="#786D60" />
    <circle cx="100" cy="90" r="34" fill="#786D60" />
    <path d="M70 196 L80 120 L120 120 L130 196 Z" fill={CROSS} />
    <path d="M86 84 c 4 -4 8 -4 12 0 M104 84 c 4 -4 8 -4 12 0 M90 104 l20 0" strokeWidth="2.5" />
    <path d="M80 140 L50 120 M120 140 L150 128" strokeWidth="6" />
    <path d="M150 128 C160 124 170 130 172 140 L160 150" fill={MUSTARD} />
    <path d="M60 196 C60 186 70 186 70 196 M130 196 C130 186 140 186 140 196" stroke={MUSTARD} strokeWidth="3" />
    <path d="M152 132 c 2 8 -2 14 -6 18 M144 128 c 0 10 -4 14 -8 16" stroke={SAGE} strokeWidth="2" strokeDasharray="2 3" />
    <ellipse cx="40" cy="186" rx="22" ry="10" fill={TERRA} />
    <ellipse cx="40" cy="176" rx="14" ry="8" fill={MUSTARD} />
    <path d="M168 24 c 6 -6 16 -6 18 4" />
  </g>
);

const Feather = () => (
  <g>
    <path d="M60 180 C80 120 120 60 160 20" strokeWidth="3" />
    <path d="M160 20 C120 30 80 60 70 120 C66 140 62 160 60 180 C90 160 130 120 150 80 C160 60 164 40 160 20 Z" fill={TERRA} />
    <path d="M160 20 C140 40 120 50 100 70 M150 50 C130 70 110 76 92 100 M140 84 C120 100 100 110 80 140" strokeWidth="1.5" />
    <path d="M160 20 C120 30 80 60 70 120 C90 90 120 50 160 20 Z" fill={HATCH} stroke="none" />
  </g>
);

const Compass = () => (
  <g>
    <circle cx="100" cy="100" r="76" fill={PAPER} />
    <circle cx="100" cy="100" r="62" fill={DOTS} />
    <path d="M100 20 L114 100 L100 180 L86 100 Z" fill={TERRA} />
    <path d="M20 100 L100 86 L180 100 L100 114 Z" fill={SAGE} />
    <circle cx="100" cy="100" r="8" fill={MUSTARD} />
    <text x="94" y="16" fontSize="14" fill={INK} stroke="none" fontFamily="serif">N</text>
  </g>
);

const Spiral = () => (
  <g>
    {[[64, 76], [136, 76], [100, 140]].map(([x, y], i) => (
      <path
        key={i}
        d={`M${x} ${y} m 0 -4 a 4 4 0 1 1 -4 4 a 10 10 0 1 1 10 10 a 18 18 0 1 1 18 -18 a 26 26 0 1 1 -26 -26`}
        strokeWidth="4"
        stroke={i === 1 ? TERRA : INK}
      />
    ))}
  </g>
);

const SpeechBubble = () => (
  <g>
    <path d="M24 40 C24 26 34 20 48 20 L152 20 C166 20 176 28 176 42 L176 110 C176 124 166 132 152 132 L80 132 L46 170 L54 132 L48 132 C34 132 24 124 24 110 Z" fill={PAPER} />
    <text x="100" y="92" textAnchor="middle" fontSize="44" fill={INK} stroke="none" fontFamily="Georgia, serif" fontStyle="italic">
      “…”
    </text>
    <path d="M130 150 C150 140 180 150 180 170 C180 190 150 196 140 186 L120 196 L128 180 C120 170 120 156 130 150 Z" fill={MUSTARD} />
  </g>
);

const TricksterMask = () => (
  <g>
    <path d="M30 60 C30 30 170 30 170 60 C170 130 140 180 100 180 C60 180 30 130 30 60 Z" fill={SAGE} />
    <path d="M30 60 C30 30 100 34 100 34 L100 180 C60 180 30 130 30 60 Z" fill={HATCH} stroke="none" />
    <path d="M54 82 C64 70 82 70 88 86 C76 92 62 92 54 82 Z" fill={INK} />
    <path d="M146 82 C136 70 118 70 112 86 C124 92 138 92 146 82 Z" fill={INK} />
    <path d="M60 130 C80 150 120 150 140 124 C120 136 80 140 60 130 Z" fill={TERRA} />
    <path d="M30 60 L10 20 L46 40 M170 60 L190 20 L154 40" fill={MUSTARD} />
  </g>
);

const SunMoon = () => (
  <g>
    <Sun cx={76} cy={84} r={36} />
    <path d="M150 90 C118 96 110 140 136 160 C150 170 170 168 182 156 C156 156 140 136 144 116 C146 104 150 96 150 90 Z" fill={PAPER} />
    <path d="M150 90 C118 96 110 140 136 160 C150 170 170 168 182 156 C156 156 140 136 144 116 C146 104 150 96 150 90 Z" fill={DOTS} />
    {[[30, 170], [180, 30], [120, 20]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y - 8} L${x + 2} ${y - 2} L${x + 8} ${y} L${x + 2} ${y + 2} L${x} ${y + 8} L${x - 2} ${y + 2} L${x - 8} ${y} L${x - 2} ${y - 2} Z`} fill={MUSTARD} />
    ))}
  </g>
);

const JarClosed = () => <Jar open={false} />;

// Registry of object drawings: key → component.
export const objects = {
  sun: () => <Sun />,
  jar: () => <Jar />,
  "jar-closed": JarClosed,
  "jar-vs-box": JarVsBox,
  kitsune: Fox,
  anubis: Anubis,
  spider: Spider,
  hammer: Hammer,
  "moon-rabbit": MoonRabbit,
  "serpent-ring": SerpentRing,
  "trojan-horse": TrojanHorse,
  temple: Temple,
  "gorgon-mask": GorgonMask,
  "broken-bow": BrokenBow,
  bow: Bow,
  "bird-target": BirdTarget,
  "eye-target": EyeTarget,
  tree: Tree,
  "world-tree": WorldTree,
  torii: Torii,
  mirror: Mirror,
  cave: Cave,
  rooster: Rooster,
  scale: Scale,
  scroll: Scroll,
  lotus: Lotus,
  swirls: Swirls,
  "heel-arrow": HeelArrow,
  "river-dip": RiverDip,
  "sea-serpents": SeaSerpents,
  "city-gate": CityGate,
  "serpent-bowl": SerpentBowl,
  mistletoe: Mistletoe,
  crown: Crown,
  "chariot-wheel": ChariotWheel,
  bee: Bee,
  "three-kami": ThreeKami,
  "ten-suns": TenSuns,
  elixir: Elixir,
  archer: Archer,
  "crowd-kami": CrowdKami,
  "sakaki-mirror": SakakiMirror,
  python: Python,
  pit: Pit,
  gourd: Gourd,
  "gum-doll": GumDoll,
  feather: Feather,
  compass: Compass,
  spiral: Spiral,
  "speech-bubble": SpeechBubble,
  "trickster-mask": TricksterMask,
  "sun-moon": SunMoon,
};
