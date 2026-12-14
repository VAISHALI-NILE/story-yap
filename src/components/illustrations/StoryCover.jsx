import Illustration, { accentColors } from "./Illustration";

// Background motifs drawn behind the main illustration on a cover.
// Trig rounded to 4 decimals so server and browser render identical SVG.
const cos = (a) => Math.round(Math.cos(a) * 1e4) / 1e4;
const sin = (a) => Math.round(Math.sin(a) * 1e4) / 1e4;

function Motif({ motif }) {
  const common = { fill: "none", stroke: "#25231F", strokeLinecap: "round", strokeOpacity: 0.35, strokeWidth: 2 };
  switch (motif) {
    case "rays":
      return (
        <g {...common}>
          {Array.from({ length: 18 }).map((_, i) => {
            const a = (i / 18) * Math.PI * 2;
            return <line key={i} x1={150 + cos(a) * 40} y1={150 + sin(a) * 40} x2={150 + cos(a) * 220} y2={150 + sin(a) * 220} />;
          })}
        </g>
      );
    case "waves":
      return (
        <g {...common}>
          {[40, 80, 120, 160, 200, 240, 280].map((y) => (
            <path key={y} d={`M-10 ${y} c 25 -14 50 14 75 0 s 50 14 75 0 s 50 14 75 0 s 50 14 75 0 s 50 14 75 0`} />
          ))}
        </g>
      );
    case "flames":
      return (
        <g {...common}>
          {[30, 90, 150, 210, 270].map((x, i) => (
            <path key={x} d={`M${x} 300 C${x - 30} 240 ${x + 10} 220 ${x} ${170 - (i % 2) * 40} C${x + 30} 220 ${x + 40} 250 ${x + 20} 300`} />
          ))}
        </g>
      );
    case "web":
      return (
        <g {...common}>
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return <line key={i} x1="150" y1="150" x2={150 + cos(a) * 220} y2={150 + sin(a) * 220} />;
          })}
          {[50, 95, 140, 185].map((r) => (
            <circle key={r} cx="150" cy="150" r={r} strokeDasharray="30 6" />
          ))}
        </g>
      );
    case "hatch":
      return <rect x="0" y="0" width="300" height="300" fill="url(#ll-hatch-light)" stroke="none" />;
    case "dots":
    default:
      return <rect x="0" y="0" width="300" height="300" fill="url(#ll-dots)" stroke="none" opacity="0.6" />;
  }
}

/**
 * StoryCover — the illustrated "plate" used on cards and story openers.
 * An accent-coloured paper with a motif, an organic blob and the drawing.
 */
export default function StoryCover({ cover = {}, title, className = "", priority = false, shape = "soft" }) {
  const accent = cover.accent ?? "mustard";
  const bg = accentColors[accent] ?? accent;
  const radius = {
    soft: "28px 10px 32px 12px / 12px 30px 10px 28px",
    alt: "12px 30px 10px 28px / 28px 10px 32px 12px",
    none: "0",
  }[shape];
  return (
    <div
      className={`relative overflow-hidden border-2 border-ink ${className}`}
      style={{ backgroundColor: bg, borderRadius: radius }}
      data-priority={priority || undefined}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Motif motif={cover.motif} />
        <path
          d="M60 70 C110 20 220 30 250 90 C280 150 260 240 190 260 C120 280 40 250 40 180 C40 130 30 100 60 70 Z"
          fill="#FAF7F0"
          fillOpacity="0.55"
          stroke="#25231F"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
      </svg>
      <Illustration
        name={cover.illustration}
        accent={accent === "mustard" ? "terracotta" : "mustard"}
        title={title ? `Illustration for ${title}` : undefined}
        className="relative mx-auto h-full w-[86%] py-[6%] drop-shadow-[3px_4px_0_rgba(37,35,31,0.18)]"
      />
    </div>
  );
}
