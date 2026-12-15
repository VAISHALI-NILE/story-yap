// Shared SVG definitions used by every drawing on the page:
//  - ll-wobble: displaces strokes slightly so lines look hand-inked
//  - ll-hatch / ll-crosshatch / ll-dots: pencil-style shading fills
// Rendered once in the root layout. Not display:none — some browsers drop
// filters and patterns defined inside hidden SVGs.

export default function InkDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        <filter id="ll-wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="ll-wobble-strong" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <pattern id="ll-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#1D1915" strokeWidth="1.3" strokeOpacity="0.75" />
        </pattern>
        <pattern id="ll-hatch-light" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#1D1915" strokeWidth="1" strokeOpacity="0.4" />
        </pattern>
        <pattern id="ll-crosshatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#1D1915" strokeWidth="1.2" strokeOpacity="0.8" />
          <line x1="0" y1="3" x2="6" y2="3" stroke="#1D1915" strokeWidth="1" strokeOpacity="0.55" />
        </pattern>
        <pattern id="ll-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#1D1915" fillOpacity="0.55" />
        </pattern>
      </defs>
    </svg>
  );
}
