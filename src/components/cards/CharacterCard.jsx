import Link from "next/link";
import Illustration, { accentColors } from "../illustrations/Illustration";

// A trading-card style portrait in an oval frame.
export default function CharacterCard({ character, cultureName, size = "md", className = "" }) {
  const small = size === "sm";
  return (
    <Link href={`/characters/${character.id}`} className={`group relative block text-center ${className}`}>
      <div
        className={`relative mx-auto overflow-hidden border-2 border-ink shadow-ink-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-ink ${small ? "h-28 w-24" : "h-44 w-36 sm:h-52 sm:w-44"}`}
        style={{ backgroundColor: accentColors[character.accent] ?? "#E8B94F", borderRadius: "50% 50% 46% 54% / 42% 44% 56% 58%" }}
      >
        <div className="absolute inset-0 dots opacity-50" aria-hidden="true" />
        <Illustration name={character.illustration} accent={character.accent === "mustard" ? "terracotta" : "mustard"} className="relative h-full w-full pt-3" />
      </div>
      <h3 className={`mt-3 font-display font-semibold leading-tight group-hover:text-terracotta ${small ? "text-lg" : "text-xl"}`}>{character.name}</h3>
      {!small && <p className="mx-auto mt-0.5 max-w-[14rem] text-sm text-brown line-clamp-2">{character.epithet}</p>}
      {cultureName && <p className="label mt-1 text-brown">{cultureName}</p>}
    </Link>
  );
}
