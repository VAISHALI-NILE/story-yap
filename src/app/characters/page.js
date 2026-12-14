import SectionHeading from "@/components/ui/SectionHeading";
import CharacterCard from "@/components/cards/CharacterCard";
import { getCharacters, getCultures } from "@/lib/data";
import { toCharacterCard } from "@/lib/data/shape";

export const metadata = {
  title: "Characters",
  description: "Meet the gods, heroes, tricksters and creatures of Little Lore — Karna, Medusa, Loki, Amaterasu, Anubis, Anansi and more.",
  alternates: { canonical: "/characters" },
};

export default async function CharactersPage() {
  const [characters, cultures] = await Promise.all([getCharacters(), getCultures()]);
  const groups = cultures
    .map((c) => ({ culture: c, list: characters.filter((ch) => ch.culture === c.id) }))
    .filter((g) => g.list.length);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading as="h1" kicker="The cast" title="Characters" intro={`${characters.length} gods, heroes, tricksters and creatures — each one connected to the stories they appear in, and to each other.`} note="tap a face" />
      <nav aria-label="Jump to culture" className="mt-10 flex flex-wrap gap-2">
        {groups.map(({ culture }) => (
          <a key={culture.id} href={`#${culture.id}`} className="sketch-pill bg-paper-light px-3.5 py-1.5 text-[0.95rem] hover:bg-mustard">
            {culture.label}
          </a>
        ))}
      </nav>
      {groups.map(({ culture, list }) => (
        <section key={culture.id} id={culture.id} aria-labelledby={`h-${culture.id}`} className="mt-16 scroll-mt-8">
          <div className="flex items-baseline gap-4 border-b-2 border-dashed border-ink/30 pb-3">
            <h2 id={`h-${culture.id}`} className="font-display text-3xl font-semibold">{culture.label}</h2>
            <span className="label text-brown">{list.length}</span>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
            {list.map((c) => (
              <li key={c.id}>
                <CharacterCard character={toCharacterCard(c)} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
