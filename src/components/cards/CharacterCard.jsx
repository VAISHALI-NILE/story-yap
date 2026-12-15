import Link from "next/link";
import Illustration, { accentColors } from "../illustrations/Illustration";

// A gallery portrait in an arched niche frame.
export default function CharacterCard({ character, cultureName, size = "md", className = "" }) {
  const small = size === "sm";
  return (
    <Link href={`/characters/${character.id}`} className={`group relative block text-center ${className}`}>
      <div
        className={`niche relative mx-auto overflow-hidden shadow-mount-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-mount ${small ? "h-28 w-24" : "h-44 w-36 sm:h-52 sm:w-44"}`}
        style={{ backgroundColor: accentColors[character.accent] ?? "#C8A45A" }}
      >
        <div className="absolute inset-0 dots opacity-50" aria-hidden="true" />
        <Illustration name={character.illustration} accent={character.accent === "gold" ? "oxblood" : "gold"} className="relative h-full w-full pt-3" plate sizes="180px" />
      </div>
      <h3 className={`mt-3 font-display font-semibold leading-tight group-hover:text-oxblood ${small ? "text-lg" : "text-xl"}`}>{character.name}</h3>
      {!small && <p className="mx-auto mt-0.5 max-w-[14rem] text-sm text-sepia line-clamp-2">{character.epithet}</p>}
      {cultureName && <p className="label mt-1 text-sepia">{cultureName}</p>}
    </Link>
  );
}
