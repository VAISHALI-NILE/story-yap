import Illustration, { accentColors, hasPlate } from "./Illustration";

// Background motifs drawn behind the main illustration on a cover.
// Trig rounded to 4 decimals so server and browser render identical SVG.
const cos = (a) => Math.round(Math.cos(a) * 1e4) / 1e4;
const sin = (a) => Math.round(Math.sin(a) * 1e4) / 1e4;

function Motif({ motif }) {
  const common = { fill: "none", stroke: "#1D1915", strokeLinecap: "round", strokeOpacity: 0.28, strokeWidth: 1.2 };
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
 * StoryCover: the framed plate used on cards and story openers.
 * Shows the generated gallery plate for the cover subject when there is one,
 * otherwise the engraved drawing on a tinted ground inside an oval cartouche.
 */
export default function StoryCover({ cover = {}, title, className = "", priority = false, sizes = "(min-width: 768px) 30vw, 90vw" }) {
  const accent = cover.accent ?? "gold";
  const bg = accentColors[accent] ?? accent;
  const alt = title ? `Plate for ${title}` : undefined;
  return (
    <div className={`frame overflow-hidden ${className}`} style={{ backgroundColor: bg }}>
      {hasPlate(cover.illustration) ? (
        <Illustration name={cover.illustration} title={alt} plate priority={priority} sizes={sizes} />
      ) : (
        <>
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <Motif motif={cover.motif} />
            <ellipse cx="150" cy="150" rx="112" ry="128" fill="#F9F5EB" fillOpacity="0.6" stroke="#1D1915" strokeOpacity="0.55" strokeWidth="1.2" />
            <ellipse cx="150" cy="150" rx="104" ry="120" fill="none" stroke="#8A6A2A" strokeOpacity="0.6" strokeWidth="1" />
          </svg>
          <Illustration
            name={cover.illustration}
            accent={accent === "gold" ? "oxblood" : "gold"}
            title={alt}
            className="relative mx-auto h-full w-[84%] py-[8%]"
          />
        </>
      )}
    </div>
  );
}
