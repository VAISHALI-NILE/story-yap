import Link from "next/link";
import Illustration, { accentColors } from "../illustrations/Illustration";

const cos = (a) => Math.round(Math.cos(a) * 1e4) / 1e4;
const sin = (a) => Math.round(Math.sin(a) * 1e4) / 1e4;

/**
 * A hand-drawn web of relationships: the character in the middle, the
 * people in their story around them, joined by inked lines. Falls back to
 * a simple list on small screens.
 */
export default function RelationshipMap({ character, relationships, characterMap }) {
  const n = relationships.length;
  const nodes = relationships.map((r, i) => {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    return { ...r, x: 50 + cos(a) * 38, y: 50 + sin(a) * 36, linked: r.characterId ? characterMap[r.characterId] : null };
  });
  return (
    <>
      {/* Desktop web */}
      <div className="relative mx-auto hidden aspect-[1.25] w-full max-w-3xl md:block">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {nodes.map((nd, i) => (
            <path
              key={i}
              d={`M50 50 Q ${(50 + nd.x) / 2 + (i % 2 ? 4 : -4)} ${(50 + nd.y) / 2 + (i % 2 ? -3 : 3)} ${nd.x} ${nd.y}`}
              fill="none"
              stroke="#1D1915"
              strokeWidth="0.35"
              strokeDasharray={nd.linked ? undefined : "1 1.2"}
              vectorEffect="non-scaling-stroke"
              style={{ strokeWidth: 2 }}
            />
          ))}
        </svg>
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="niche relative mx-auto h-36 w-32 overflow-hidden shadow-mount" style={{ backgroundColor: accentColors[character.accent] }}>
            <Illustration name={character.illustration} accent={character.accent === "gold" ? "oxblood" : "gold"} className="h-full w-full pt-2" plate sizes="128px" />
          </div>
          <p className="mt-2 font-display text-xl font-semibold">{character.name}</p>
        </div>
        {nodes.map((nd, i) => {
          const inner = (
            <>
              {nd.linked ? (
                <span className="relative mx-auto block h-16 w-16 overflow-hidden rounded-full border border-ink bg-paper-light" style={{ backgroundColor: accentColors[nd.linked.accent] }}>
                  <Illustration name={nd.linked.illustration} className="h-full w-full" wobble={false} strokeWidth={4} plate sizes="64px" />
                </span>
              ) : (
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-dotted border-ink bg-paper-light font-display text-lg italic">
                  {(nd.name ?? "?").charAt(0)}
                </span>
              )}
              <span className="mt-1 block font-display font-semibold leading-tight">{nd.linked?.name ?? nd.name}</span>
              <span className="block font-gloss text-lg leading-tight text-oxblood">{nd.relation}</span>
            </>
          );
          return (
            <div key={i} className="absolute w-40 -translate-x-1/2 -translate-y-1/2 bg-paper/85 px-1 py-1 text-center" style={{ left: `${nd.x}%`, top: `${nd.y}%` }}>
              {nd.linked ? (
                <Link href={`/characters/${nd.linked.id}`} className="group block hover:[&_span]:text-oxblood">
                  {inner}
                </Link>
              ) : (
                inner
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile list */}
      <ul className="space-y-3 md:hidden">
        {nodes.map((nd, i) => (
          <li key={i} className="flex items-center gap-3 frame bg-paper-light p-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border border-ink" style={{ backgroundColor: nd.linked ? accentColors[nd.linked.accent] : "#F9F5EB" }}>
              {nd.linked ? <Illustration name={nd.linked.illustration} className="h-full w-full" wobble={false} strokeWidth={4} /> : <span className="font-display italic">{nd.name?.charAt(0)}</span>}
            </span>
            <span className="min-w-0">
              {nd.linked ? (
                <Link href={`/characters/${nd.linked.id}`} className="font-display text-lg font-semibold underline decoration-dotted underline-offset-4">{nd.linked.name}</Link>
              ) : (
                <span className="font-display text-lg font-semibold">{nd.name}</span>
              )}
              <span className="block text-sepia">{nd.relation}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
