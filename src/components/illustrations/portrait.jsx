// Composable ink portrait. Every character profile is the same hand-drawn
// head (facing right, 200×200 space) dressed with hair, headgear, beard and
// attributes. This keeps the cast visually consistent — like one illustrator
// drew them all — while each figure stays recognisable by its symbols.

// Trig rounded to 4 decimals so server and browser render identical SVG.
const cos = (a) => Math.round(Math.cos(a) * 1e4) / 1e4;
const sin = (a) => Math.round(Math.sin(a) * 1e4) / 1e4;

const INK = "#1D1915";
const PAPER = "#F9F5EB";
const ACCENT = "var(--ill-accent, #C8A45A)";
const HATCH = "url(#ll-hatch)";
const CROSS = "url(#ll-crosshatch)";

const FACE =
  "M78 150 C62 132 56 104 62 82 C68 56 92 40 118 42 C134 44 142 58 141 74 L143 87 L155 103 C156 106 153 108 149 108 L144 109 L145 115 L140 119 L144 124 C144 129 142 133 139 135 C135 143 127 148 115 148 C109 148 104 147 100 145";

// --------------------------------------------------------------- hair
const hairStyles = {
  cap: (
    <path d="M60 90 C56 60 84 36 116 38 C134 39 145 52 143 68 C128 60 110 60 99 68 C94 76 93 82 93 88 C82 86 70 92 66 106 Z" fill={CROSS} />
  ),
  short: (
    <path d="M60 92 C56 60 84 36 116 38 C134 39 145 52 143 68 C128 60 110 60 99 68 C94 76 93 82 93 88 C82 86 70 92 66 106 Z" fill={CROSS} />
  ),
  curly: (
    <g>
      <path d="M60 94 C52 64 80 34 114 36 C136 37 148 52 144 68 C128 60 110 60 99 68 C94 76 93 82 93 88 C82 86 70 92 66 106 Z" fill={CROSS} />
      {[[70, 50], [88, 38], [108, 34], [128, 40], [62, 70]].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 6} ${y} c 0 -8 12 -8 12 0 c 0 8 -12 8 -12 0`} fill={PAPER} />
      ))}
    </g>
  ),
  long: (
    <path d="M118 38 C88 34 60 50 58 86 C56 122 50 152 42 182 C58 186 72 180 80 170 C74 150 76 128 84 112 C90 100 93 90 93 86 C104 70 124 62 143 66 C144 50 134 39 118 38 Z" fill={CROSS} />
  ),
  bun: (
    <g>
      <circle cx="70" cy="52" r="17" fill={CROSS} />
      <path d="M60 92 C56 60 84 38 116 39 C134 40 145 52 143 68 C128 60 110 60 99 68 C94 76 93 82 93 88 C82 86 70 92 66 106 Z" fill={HATCH} />
    </g>
  ),
  wild: (
    <path d="M62 110 L44 96 L60 86 L40 70 L62 66 L50 46 L74 50 L72 28 L92 40 L100 18 L112 38 L128 22 L130 42 L150 36 L143 66 C128 60 110 60 99 68 C94 76 93 82 93 88 C82 86 70 92 66 106 Z" fill={CROSS} />
  ),
  snakes: (
    <g>
      <path d="M60 92 C56 60 84 38 116 39 C134 40 145 52 143 68 C128 60 110 60 99 68 C94 76 93 82 93 88 C82 86 70 92 66 106 Z" fill={HATCH} />
      {[
        "M70 52 C56 40 60 24 46 18",
        "M92 40 C88 24 100 16 94 4",
        "M118 40 C124 24 140 26 144 10",
        "M138 54 C152 46 160 56 172 44",
        "M62 78 C44 76 40 60 24 62",
        "M64 104 C48 112 46 128 30 130",
        "M76 124 C66 140 74 154 62 166",
      ].map((d, i) => (
        <g key={i}>
          <path d={d} strokeWidth="5" />
          <path d={d} stroke="var(--color-verdigris, #B7C6B0)" strokeWidth="2" />
        </g>
      ))}
      {[[46, 18], [94, 4], [144, 10], [172, 44], [24, 62], [30, 130], [62, 166]].map(([x, y], i) => (
        <g key={`h${i}`}>
          <ellipse cx={x} cy={y} rx="6" ry="4.5" fill="var(--color-verdigris, #B7C6B0)" />
          <path d={`M${x - 6} ${y} l -6 -2 m 6 2 l -6 3`} strokeWidth="1.5" stroke="#7E2A30" />
        </g>
      ))}
    </g>
  ),
  veil: (
    <path d="M116 36 C86 32 58 48 56 84 C54 120 46 156 36 190 L84 190 C78 168 78 140 86 118 C92 102 96 88 96 80 C110 62 128 56 146 66 C146 48 134 37 116 36 Z" fill={ACCENT} />
  ),
};

// ------------------------------------------------------------ headgear
const headgear = {
  crown: (
    <path d="M84 48 L86 18 L100 34 L112 10 L122 32 L136 18 L140 52 C122 44 102 44 84 48 Z" fill={ACCENT} />
  ),
  "tall-crown": (
    <g>
      <path d="M84 50 C88 32 98 12 112 2 C126 12 136 32 140 52 C122 44 102 44 84 50 Z" fill={ACCENT} />
      <path d="M92 38 C106 34 120 34 134 38 M98 24 C108 21 118 21 128 24" />
      <circle cx="112" cy="44" r="3.5" fill={PAPER} />
    </g>
  ),
  peacock: (
    <g>
      <path d="M84 48 L88 26 L112 20 L136 26 L140 52 C122 44 102 44 84 48 Z" fill={ACCENT} />
      <path d="M112 22 C108 6 118 -2 126 4" />
      <path d="M120 2 C112 -8 140 -12 138 2 C136 12 122 12 120 2 Z" fill="var(--color-verdigris, #B7C6B0)" />
      <circle cx="129" cy="3" r="4" fill="#2f5d73" />
    </g>
  ),
  "sun-halo": (
    <g>
      <circle cx="104" cy="96" r="88" fill={ACCENT} fillOpacity="0.55" />
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const r1 = 90;
        const r2 = i % 2 ? 100 : 108;
        return (
          <line
            key={i}
            x1={104 + cos(a) * r1}
            y1={96 + sin(a) * r1}
            x2={104 + cos(a) * r2}
            y2={96 + sin(a) * r2}
          />
        );
      })}
    </g>
  ),
  "helmet-crest": (
    <g>
      <path d="M56 100 C52 60 80 34 116 36 C138 38 148 54 146 74 L128 72 L126 96 L112 98 C104 108 104 118 108 130 L84 152 C70 140 58 122 56 100 Z" fill="#A9A49A" />
      <path d="M56 100 C52 60 80 34 116 36 C138 38 148 54 146 74 L128 72 L126 96 L112 98 C104 108 104 118 108 130 L84 152 C70 140 58 122 56 100 Z" fill={HATCH} />
      <path d="M62 50 C70 14 120 0 150 20 C130 18 100 22 80 44" fill="#7E2A30" />
      <path d="M66 46 C76 22 112 10 142 20" strokeDasharray="2 5" />
    </g>
  ),
  "winged-cap": (
    <g>
      <path d="M62 80 C60 52 86 36 116 38 C134 39 146 50 146 64 C120 58 90 62 62 80 Z" fill={ACCENT} />
      <path d="M78 56 C60 30 40 34 30 26 C40 44 34 48 46 56 C38 60 50 66 70 66 Z" fill={PAPER} />
      <path d="M40 40 L64 58 M44 50 L66 62" />
    </g>
  ),
  pilos: (
    <path d="M70 62 C78 36 96 12 110 8 C124 14 138 38 146 62 C120 54 94 54 70 62 Z" fill={ACCENT} />
  ),
  "wide-hat": (
    <g>
      <path d="M20 70 C60 52 150 46 186 64 C170 74 120 72 100 70 C70 70 40 76 20 70 Z" fill="#6A5A46" />
      <path d="M68 62 C70 30 90 14 112 14 C132 16 142 34 142 58" fill="#6A5A46" />
      <path d="M68 62 C70 30 90 14 112 14 C132 16 142 34 142 58" fill={HATCH} />
    </g>
  ),
  laurel: (
    <g>
      <path d="M66 70 C80 44 110 38 140 48" />
      {[[72, 62], [82, 52], [94, 46], [108, 43], [122, 44], [134, 47]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y - 5} rx="7" ry="3.5" transform={`rotate(${-30 + i * 8} ${x} ${y - 5})`} fill="var(--color-verdigris, #B7C6B0)" />
      ))}
    </g>
  ),
  tiara: <path d="M88 50 C104 40 124 40 140 48 L136 40 L128 44 L120 34 L112 44 L102 36 L96 46 Z" fill={ACCENT} />,
  "sun-crown": (
    <g>
      {Array.from({ length: 9 }).map((_, i) => {
        const a = Math.PI + (i / 8) * Math.PI;
        return <line key={i} x1={108 + cos(a) * 44} y1={60 + sin(a) * 44} x2={108 + cos(a) * 64} y2={60 + sin(a) * 64} />;
      })}
      <path d="M82 50 L88 28 L100 38 L110 22 L120 38 L132 28 L138 54 C120 46 100 46 82 50 Z" fill={ACCENT} />
    </g>
  ),
  hairpins: (
    <g>
      <path d="M56 40 L92 62" strokeWidth="3" />
      <circle cx="54" cy="38" r="5" fill={ACCENT} />
      <path d="M62 30 L84 56" />
    </g>
  ),
};

// --------------------------------------------------------------- beard
const beards = {
  short: <path d="M100 145 C104 156 120 160 134 150 C141 144 144 134 141 128 L136 132 C128 140 112 146 100 145 Z" fill={CROSS} />,
  long: (
    <path d="M98 140 C96 160 104 190 126 196 C130 180 146 172 144 150 C144 140 144 132 141 128 C134 136 126 142 116 144 C110 144 104 143 98 140 Z" fill={CROSS} />
  ),
  red: <path d="M100 145 C102 162 120 168 136 154 C143 146 145 134 141 128 L136 132 C128 140 112 146 100 145 Z" fill="#7E2A30" />,
};

// ---------------------------------------------------------- attributes
const extras = {
  earring: <circle cx="88" cy="112" r="6" fill={ACCENT} />,
  kundala: (
    <g>
      <circle cx="88" cy="116" r="10" fill={ACCENT} />
      <circle cx="88" cy="116" r="4" fill={PAPER} />
    </g>
  ),
  armor: (
    <g>
      <path d="M40 196 C46 180 62 172 78 174 L104 174 C122 174 140 182 150 196 Z" fill={ACCENT} />
      {[56, 76, 96, 116, 136].map((x) => (
        <path key={x} d={`M${x - 8} 192 c 0 -8 16 -8 16 0`} />
      ))}
    </g>
  ),
  bow: (
    <g>
      <path d="M170 20 C200 70 200 130 170 182" strokeWidth="4" />
      <path d="M170 20 L170 182" strokeWidth="1.2" />
    </g>
  ),
  flute: (
    <g>
      <path d="M134 128 L196 150" strokeWidth="7" stroke={INK} />
      <path d="M134 128 L196 150" strokeWidth="4" stroke={ACCENT} />
      {[150, 162, 174].map((x) => (
        <circle key={x} cx={x} cy={128 + (x - 134) * 0.355} r="1.4" fill={INK} />
      ))}
    </g>
  ),
  mace: (
    <g>
      <path d="M176 196 L176 110" strokeWidth="5" />
      <circle cx="176" cy="96" r="18" fill={ACCENT} />
      <path d="M162 90 L190 90 M164 104 L188 104" />
    </g>
  ),
  axe: (
    <g>
      <path d="M180 196 L164 70" strokeWidth="5" />
      <path d="M160 64 C150 70 148 92 158 100 L180 90 L172 64 Z" fill="#A9A49A" />
    </g>
  ),
  owl: (
    <g transform="translate(150 140)">
      <path d="M0 40 C-6 20 -4 0 10 -4 C24 0 26 20 20 40 Z" fill={ACCENT} />
      <circle cx="5" cy="6" r="5" fill={PAPER} />
      <circle cx="16" cy="6" r="5" fill={PAPER} />
      <circle cx="5" cy="6" r="1.8" fill={INK} />
      <circle cx="16" cy="6" r="1.8" fill={INK} />
      <path d="M8 14 L10.5 18 L13 14" />
      <path d="M4 26 c 4 3 8 3 12 0" />
    </g>
  ),
  sword: (
    <g>
      <path d="M182 196 L168 60" strokeWidth="5" />
      <path d="M182 196 L168 60" strokeWidth="2" stroke="#F9F5EB" />
      <path d="M160 168 L192 164" strokeWidth="5" />
    </g>
  ),
  lightning: <path d="M178 6 L156 64 L174 62 L150 128 L192 52 L172 56 L192 6 Z" fill={ACCENT} />,
  "jar-small": (
    <g transform="translate(150 120)">
      <path d="M6 0 L30 0 L28 8 C42 16 44 50 32 72 L4 72 C-8 50 -6 16 8 8 Z" fill="#7E2A30" />
      <path d="M2 30 L36 30" strokeDasharray="3 4" />
    </g>
  ),
  eyepatch: (
    <g>
      <path d="M70 60 L146 90" strokeWidth="2" />
      <ellipse cx="130" cy="82" rx="10" ry="8" fill={INK} />
    </g>
  ),
  raven: (
    <g transform="translate(146 136)">
      <path d="M0 30 C4 10 20 0 34 6 L44 2 L38 12 C40 28 28 44 8 44 L-6 54 L0 40 Z" fill={INK} />
      <circle cx="32" cy="10" r="1.8" fill={PAPER} stroke="none" />
    </g>
  ),
  hammer: (
    <g>
      <path d="M176 196 L176 128" strokeWidth="8" />
      <path d="M176 196 L176 128" strokeWidth="4" stroke="#6A5A46" />
      <rect x="150" y="96" width="52" height="34" rx="4" fill="#A9A49A" />
      <rect x="150" y="96" width="52" height="34" rx="4" fill={HATCH} />
    </g>
  ),
  snake: (
    <g>
      <path d="M40 196 C60 170 30 160 52 140 C70 124 50 110 30 116" strokeWidth="7" />
      <path d="M40 196 C60 170 30 160 52 140 C70 124 50 110 30 116" strokeWidth="3.5" stroke="var(--color-verdigris, #B7C6B0)" />
      <ellipse cx="28" cy="116" rx="7" ry="5" fill="var(--color-verdigris, #B7C6B0)" />
      <path d="M21 116 l -8 -3 m 8 3 l -8 3" stroke="#7E2A30" strokeWidth="1.5" />
    </g>
  ),
  magatama: (
    <g>
      <path d="M78 176 C96 186 120 186 136 176" strokeDasharray="1 6" strokeWidth="3" />
      <path d="M104 182 c 8 -4 14 4 8 10 c -4 4 -10 4 -8 -4" fill="#7E2A30" />
    </g>
  ),
  waves: (
    <g>
      <path d="M0 176 C20 160 40 192 60 176 C80 160 100 192 120 176 C140 160 160 192 180 176 C190 168 200 172 200 172 L200 200 L0 200 Z" fill="var(--color-lapis-pale, #C6D0E2)" />
      <path d="M10 188 c 10 -6 20 6 30 0 M70 190 c 10 -6 20 6 30 0 M130 188 c 10 -6 20 6 30 0" />
    </g>
  ),
  moon: (
    <g>
      <circle cx="160" cy="44" r="30" fill={PAPER} />
      <circle cx="160" cy="44" r="30" fill="url(#ll-dots)" />
    </g>
  ),
  ribbon: <path d="M70 172 C40 160 30 120 10 110 C30 130 20 160 60 186" fill={ACCENT} />,
  motion: <path d="M170 60 c 10 10 10 30 0 40 M182 50 c 14 16 14 44 0 60 M24 140 c -10 10 -10 24 0 34" />,
  speech: <path d="M150 112 L178 98 M152 124 L186 124 M150 136 L178 150" strokeWidth="2.5" />,
  flowers: (
    <g>
      {[[70, 54], [86, 42], [62, 72]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="7" fill={ACCENT} />
          <circle cx={x} cy={y} r="2" fill={INK} />
        </g>
      ))}
    </g>
  ),
  stone: (
    <g>
      <path d="M110 60 L118 80 L108 96 M70 110 L84 118 L80 134 M126 120 L118 136" strokeWidth="1.8" />
    </g>
  ),
  "pointing-hand": (
    <g>
      <path d="M150 168 L150 150 C150 144 160 144 160 150 L160 140 L196 140 C200 140 200 148 196 148 L170 148 L174 162 C176 172 168 180 156 178 Z" fill={PAPER} />
    </g>
  ),
};

/**
 * Portrait — compose a character head from named parts.
 * @param {object} p
 * @param {string} [p.hair]  key of hairStyles
 * @param {string} [p.headgear] key of headgear (drawn after hair)
 * @param {string} [p.behind] headgear key drawn behind the head (e.g. sun-halo)
 * @param {string} [p.beard]
 * @param {string[]} [p.extras] attribute keys
 * @param {string} [p.skin]  face fill colour
 * @param {"open"|"closed"|"sly"} [p.eyes]
 * @param {"calm"|"angry"} [p.brow]
 * @param {number} [p.tilt] rotation of the head in degrees
 * @param {boolean} [p.stone] petrified variant
 */
export function Portrait({
  hair = "short",
  headgear: hg,
  behind,
  beard,
  extras: ex = [],
  skin = PAPER,
  eyes = "open",
  brow = "calm",
  tilt = 0,
  stone = false,
}) {
  const front = ex.filter((e) => !["bow", "moon", "ribbon", "motion"].includes(e));
  const back = ex.filter((e) => ["bow", "moon", "ribbon", "motion"].includes(e));
  const faceFill = stone ? "#CFC9BC" : skin;
  // Long hair is two layers: the length behind the head, a cap on top.
  const hairNode = hair === "long" ? hairStyles.cap : hairStyles[hair];
  return (
    <g>
      {behind && headgear[behind]}
      {back.map((e) => (
        <g key={e}>{extras[e]}</g>
      ))}
      {hair === "long" && hairStyles.long}
      <g transform={tilt ? `rotate(${tilt} 100 140)` : undefined}>
        {/* neck + shoulders */}
        <path d="M78 150 L76 176 M100 145 L103 176" />
        <path d="M40 198 C46 182 62 174 76 176 C88 182 96 182 103 176 C120 176 140 182 150 198" fill={faceFill} />
        <path d={`${FACE} C 92 150 84 152 78 150 Z`} fill={faceFill} />
        {/* jaw shading */}
        <path d="M78 150 C70 140 64 124 64 110 C72 128 84 140 100 145 C92 150 84 152 78 150 Z" fill="url(#ll-hatch-light)" stroke="none" />
        {stone && <path d={`${FACE} C 92 150 84 152 78 150 Z`} fill="url(#ll-dots)" />}
        {hairNode}
        {/* ear */}
        {!["veil", "long"].includes(hair) && !hg?.includes("helmet") && (
          <path d="M94 88 C84 82 80 96 84 104 C86 110 92 112 96 106" fill={faceFill} />
        )}
        {/* brow + eye */}
        {brow === "angry" ? (
          <path d="M118 68 L139 76" strokeWidth="3.5" />
        ) : (
          <path d="M119 72 C125 68 133 68 139 72" />
        )}
        {eyes === "closed" ? (
          <path d="M123 82 C127 86 132 86 136 82" />
        ) : eyes === "sly" ? (
          <>
            <path d="M123 81 C127 78 133 78 137 80 C133 83 127 83 123 81 Z" fill={PAPER} />
            <circle cx="133" cy="80.5" r="1.8" fill={INK} />
          </>
        ) : (
          <>
            <path d="M123 80 C127 76 133 76 136 80 C132 84 127 84 123 80 Z" fill={PAPER} />
            <circle cx="131" cy="80" r="2.2" fill={INK} />
          </>
        )}
        {/* cheek mark — a little colour, like a hand-tinted print */}
        <circle cx="120" cy="108" r="7" fill="#7E2A30" fillOpacity="0.18" stroke="none" />
        {beard && beards[beard]}
        {hg && headgear[hg]}
        {front.map((e) => (
          <g key={e}>{extras[e]}</g>
        ))}
      </g>
    </g>
  );
}

// Character portrait recipes.
export const portraits = {
  "karna-portrait": { hair: "long", headgear: "sun-crown", extras: ["kundala", "armor"] },
  "bowed-head": { hair: "long", headgear: "sun-crown", extras: ["kundala", "armor"], eyes: "closed", tilt: 16 },
  "arjuna-portrait": { hair: "long", headgear: "tall-crown", extras: ["bow", "earring"] },
  "krishna-portrait": { hair: "long", headgear: "peacock", extras: ["flute", "earring"], skin: "#8FA6CF" },
  "kunti-portrait": { hair: "veil", extras: ["earring"] },
  "duryodhana-portrait": { hair: "short", headgear: "crown", beard: "short", extras: ["mace", "earring"] },
  "drona-portrait": { hair: "bun", beard: "long", extras: ["bow"] },
  "sleeping-teacher": { hair: "bun", beard: "long", eyes: "closed", tilt: -8, extras: ["axe"] },
  "angry-sage": { hair: "bun", beard: "long", brow: "angry", extras: ["axe"] },
  "teacher-pointing": { hair: "bun", beard: "short", extras: ["pointing-hand"] },
  "medusa-portrait": { hair: "snakes", extras: ["earring"], skin: "#DDE3BF" },
  "maiden-hair": { hair: "long", extras: ["flowers", "earring"] },
  "stone-figure": { hair: "curly", stone: true, extras: ["stone"], eyes: "closed" },
  "athena-portrait": { hair: "long", headgear: "helmet-crest", extras: ["owl"] },
  "perseus-portrait": { hair: "curly", headgear: "winged-cap", extras: ["sword"] },
  "zeus-portrait": { hair: "curly", headgear: "laurel", beard: "long", extras: ["lightning"] },
  "pandora-portrait": { hair: "long", headgear: "tiara", extras: ["jar-small", "earring"] },
  "achilles-portrait": { hair: "curly", headgear: "helmet-crest", extras: ["sword"] },
  "odysseus-portrait": { hair: "curly", headgear: "pilos", beard: "short", eyes: "sly" },
  "priest-warning": { hair: "short", headgear: "laurel", beard: "long", brow: "angry", extras: ["speech"] },
  "loki-portrait": { hair: "wild", eyes: "sly", extras: ["snake"] },
  "odin-portrait": { hair: "long", headgear: "wide-hat", beard: "long", extras: ["eyepatch", "raven"] },
  "thor-portrait": { hair: "long", beard: "red", extras: ["hammer"] },
  "amaterasu-portrait": { hair: "long", behind: "sun-halo", extras: ["magatama", "earring"] },
  "susanoo-portrait": { hair: "wild", beard: "short", extras: ["sword", "waves"] },
  "change-portrait": { hair: "bun", headgear: "hairpins", extras: ["moon", "ribbon", "earring"] },
  dancer: { hair: "long", headgear: "hairpins", extras: ["ribbon", "motion"], eyes: "closed" },
};
