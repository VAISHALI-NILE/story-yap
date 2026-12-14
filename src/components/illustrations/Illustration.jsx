import { objects } from "./objects";
import { Portrait, portraits } from "./portrait";

export const accentColors = {
  mustard: "#E8B94F",
  sage: "#C5CE99",
  terracotta: "#A94E43",
  dusk: "#9DB3BF",
  brown: "#786D60",
  paper: "#F4EFE4",
};

export function hasIllustration(name) {
  return Boolean(objects[name] || portraits[name]);
}

// Consistent fallback when a drawing hasn't been made yet: an empty,
// taped-down frame with a doodled star — never a broken image.
function Placeholder() {
  return (
    <g>
      <rect x="30" y="30" width="140" height="140" rx="10" fill="#FAF7F0" strokeDasharray="6 7" />
      <path d="M100 74 L107 93 L127 94 L111 106 L117 126 L100 114 L83 126 L89 106 L73 94 L93 93 Z" fill="var(--ill-accent, #E8B94F)" />
    </g>
  );
}

/**
 * Illustration — renders a named ink drawing from the registry.
 * @param {string} name     registry key (object or portrait)
 * @param {string} accent   accent colour token (mustard, sage, terracotta, dusk)
 * @param {string} title    accessible description; omit for decorative use
 * @param {boolean} wobble  apply the hand-inked line filter
 */
export default function Illustration({ name, accent = "mustard", title, className = "", wobble = true, strokeWidth = 3 }) {
  const Obj = objects[name];
  const recipe = portraits[name];
  const style = { "--ill-accent": accentColors[accent] ?? accent };
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      fill="none"
      stroke="#25231F"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
    >
      {title && <title>{title}</title>}
      <g filter={wobble ? "url(#ll-wobble)" : undefined}>
        {Obj ? <Obj /> : recipe ? <Portrait {...recipe} /> : <Placeholder />}
      </g>
    </svg>
  );
}
