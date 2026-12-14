import Image from "next/image";
import { plates } from "@/content/plates";
import { objects } from "./objects";
import { Portrait, portraits } from "./portrait";

export const accentColors = {
  gold: "#C8A45A",
  verdigris: "#A9BFAE",
  oxblood: "#B4635C",
  lapis: "#9FB2D6",
  sepia: "#6A5A46",
  paper: "#F1EADB",
};

export function hasIllustration(name) {
  return Boolean(objects[name] || portraits[name]);
}

export function hasPlate(name) {
  return Boolean(plates[name]);
}

// Consistent fallback when a drawing hasn't been made yet: an empty,
// mounted frame with an engraved star — never a broken image.
function Placeholder() {
  return (
    <g>
      <rect x="30" y="30" width="140" height="140" rx="10" fill="#F9F5EB" strokeDasharray="6 7" />
      <path d="M100 74 L107 93 L127 94 L111 106 L117 126 L100 114 L83 126 L89 106 L73 94 L93 93 Z" fill="var(--ill-accent, #C8A45A)" />
    </g>
  );
}

/**
 * Illustration — renders a named ink drawing from the registry.
 * @param {string} name     registry key (object or portrait)
 * @param {string} accent   accent colour token (gold, verdigris, oxblood, lapis)
 * @param {string} title    accessible description; omit for decorative use
 * @param {boolean} wobble  apply the hand-inked line filter
 * @param {boolean} plate   prefer the generated gallery plate when one exists;
 *                          it fills the nearest positioned parent
 */
export default function Illustration({ name, accent = "gold", title, className = "", wobble = true, strokeWidth = 2.2, plate = false, sizes = "(min-width: 768px) 40vw, 90vw", priority = false }) {
  if (plate && plates[name]) {
    return <Image src={plates[name].src} alt={title ?? ""} fill sizes={sizes} priority={priority} className="object-cover" />;
  }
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
      stroke="#1D1915"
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
