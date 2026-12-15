// Engraved ornaments used as decoration: rosettes, fleurons, pointers and
// rules in the manner of old printed books. All inherit `currentColor` and
// are aria-hidden. (Export names are kept from the earlier doodle set so
// existing call sites keep working.)

function Svg({ viewBox, className = "", children, strokeWidth = 1.5 }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
    >
      {children}
    </svg>
  );
}

// Eight-point compass rosette
export function Star({ className = "w-6 h-6", filled = false }) {
  return (
    <Svg viewBox="0 0 40 40" className={className}>
      <path d="M20 2 L23 17 L38 20 L23 23 L20 38 L17 23 L2 20 L17 17 Z" fill={filled ? "currentColor" : "none"} />
      <path d="M20 8 L22 18 L32 20 L22 22 L20 32 L18 22 L8 20 L18 18 Z" transform="rotate(45 20 20)" fill="currentColor" fillOpacity="0.35" />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
    </Svg>
  );
}

// Four-point star with a pearl
export function Sparkle({ className = "w-6 h-6" }) {
  return (
    <Svg viewBox="0 0 40 40" className={className} strokeWidth={1}>
      <path d="M20 2 C21 15 25 19 38 20 C25 21 21 25 20 38 C19 25 15 21 2 20 C15 19 19 15 20 2 Z" fill="currentColor" />
    </Svg>
  );
}

// Cross pattée, used as a small section mark
export function Asterisk({ className = "w-5 h-5" }) {
  return (
    <Svg viewBox="0 0 40 40" className={className} strokeWidth={1}>
      <path
        d="M16 4 H24 L22 16 L36 14 V26 L22 24 L24 36 H16 L18 24 L4 26 V14 L18 16 Z"
        fill="currentColor"
      />
    </Svg>
  );
}

// Flourished pointer with a lozenge head
export function CurlyArrow({ className = "w-16 h-10", flip = false }) {
  return (
    <Svg viewBox="0 0 100 60" className={className}>
      <g transform={flip ? "scale(-1 1) translate(-100 0)" : undefined}>
        <path d="M6 14 C22 4 38 14 32 26 C28 34 18 28 24 22 C34 14 52 36 84 44" />
        <path d="M84 44 L76 36 L92 46 L80 52 Z" fill="currentColor" />
      </g>
    </Svg>
  );
}

export function StraightArrow({ className = "w-12 h-6" }) {
  return (
    <Svg viewBox="0 0 80 30" className={className}>
      <path d="M4 15 H66" />
      <path d="M66 15 L58 9 L76 15 L58 21 Z" fill="currentColor" />
      <circle cx="6" cy="15" r="2.5" fill="currentColor" />
    </Svg>
  );
}

// Ornamental rule: hairlines meeting at a lozenge
export function Squiggle({ className = "w-24 h-4" }) {
  return (
    <Svg viewBox="0 0 120 16" className={className} strokeWidth={1}>
      <path d="M2 8 H48 M72 8 H118" />
      <path d="M60 2 L68 8 L60 14 L52 8 Z" fill="currentColor" />
      <circle cx="44" cy="8" r="1.6" fill="currentColor" />
      <circle cx="76" cy="8" r="1.6" fill="currentColor" />
    </Svg>
  );
}

// Oval cartouche (double hairline)
export function ScribbleCircle({ className = "" }) {
  return (
    <Svg viewBox="0 0 200 80" className={className} strokeWidth={1.2}>
      <ellipse cx="100" cy="40" rx="96" ry="36" />
      <ellipse cx="100" cy="40" rx="90" ry="31" strokeOpacity="0.6" />
    </Svg>
  );
}

// Double rule underline
export function Underline({ className = "w-full h-3" }) {
  return (
    <Svg viewBox="0 0 200 12" className={className} strokeWidth={1.2}>
      <path d="M2 4 H198 M2 9 H198" />
    </Svg>
  );
}

// Three-dot ornament (dinkus)
export function Dots({ className = "w-10 h-3" }) {
  return (
    <svg viewBox="0 0 60 12" className={className} aria-hidden="true">
      {[6, 24, 42].map((x) => (
        <path key={x} d={`M${x + 6} 2 L${x + 10} 6 L${x + 6} 10 L${x + 2} 6 Z`} fill="currentColor" />
      ))}
    </svg>
  );
}
