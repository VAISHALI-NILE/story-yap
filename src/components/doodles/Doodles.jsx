// Small hand-drawn marks used as decoration: stars, arrows, squiggles,
// scribbled circles. All inherit `currentColor` and are aria-hidden.

function Svg({ viewBox, className = "", children, strokeWidth = 2.5 }) {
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
      <g filter="url(#ll-wobble)">{children}</g>
    </svg>
  );
}

export function Star({ className = "w-6 h-6", filled = false }) {
  return (
    <Svg viewBox="0 0 40 40" className={className}>
      <path
        d="M20 3 L24 15 L37 16 L27 24 L31 37 L20 29 L9 37 L13 24 L3 16 L16 15 Z"
        fill={filled ? "currentColor" : "none"}
      />
    </Svg>
  );
}

export function Sparkle({ className = "w-6 h-6" }) {
  return (
    <Svg viewBox="0 0 40 40" className={className}>
      <path d="M20 2 C21 14 26 19 38 20 C26 21 21 26 20 38 C19 26 14 21 2 20 C14 19 19 14 20 2 Z" fill="currentColor" />
    </Svg>
  );
}

export function Asterisk({ className = "w-5 h-5" }) {
  return (
    <Svg viewBox="0 0 40 40" className={className} strokeWidth={3}>
      <path d="M20 4 L20 36 M6 12 L34 28 M6 28 L34 12" />
    </Svg>
  );
}

export function CurlyArrow({ className = "w-16 h-10", flip = false }) {
  return (
    <Svg viewBox="0 0 100 60" className={className}>
      <g transform={flip ? "scale(-1 1) translate(-100 0)" : undefined}>
        <path d="M4 10 C30 4 46 30 34 40 C24 48 18 30 36 26 C56 22 70 40 92 48" />
        <path d="M80 50 L93 48 L86 37" />
      </g>
    </Svg>
  );
}

export function StraightArrow({ className = "w-12 h-6" }) {
  return (
    <Svg viewBox="0 0 80 30" className={className}>
      <path d="M4 16 C24 13 48 17 74 14" />
      <path d="M62 5 L75 14 L63 24" />
    </Svg>
  );
}

export function Squiggle({ className = "w-24 h-4" }) {
  return (
    <Svg viewBox="0 0 120 16" className={className}>
      <path d="M2 8 C10 0 18 16 26 8 S42 0 50 8 S66 16 74 8 S90 0 98 8 S114 16 118 8" />
    </Svg>
  );
}

export function ScribbleCircle({ className = "" }) {
  return (
    <Svg viewBox="0 0 200 80" className={className} strokeWidth={2.2}>
      <path d="M30 18 C80 2 170 6 190 30 C206 52 150 76 92 74 C30 72 2 56 8 36 C14 18 60 8 120 10" />
    </Svg>
  );
}

export function Underline({ className = "w-full h-3" }) {
  return (
    <Svg viewBox="0 0 200 12" className={className} strokeWidth={3}>
      <path d="M2 8 C 40 3, 80 11, 120 6 S 180 4, 198 7" />
    </Svg>
  );
}

export function Dots({ className = "w-10 h-3" }) {
  return (
    <svg viewBox="0 0 60 12" className={className} aria-hidden="true">
      {[6, 24, 42].map((x) => (
        <circle key={x} cx={x + 6} cy="6" r="3" fill="currentColor" />
      ))}
    </svg>
  );
}
