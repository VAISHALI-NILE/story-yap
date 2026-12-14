import { notFound } from "next/navigation";
import Link from "next/link";
import Illustration, { accentColors } from "@/components/illustrations/Illustration";
import RelationshipMap from "@/components/characters/RelationshipMap";
import BookmarkButton from "@/components/characters/BookmarkButton";
import StoryCard from "@/components/cards/StoryCard";
import CharacterCard from "@/components/cards/CharacterCard";
import { Label, Note, Stamp } from "@/components/ui/Label";
import { Star } from "@/components/doodles/Doodles";
import { getCharacter, getCharacters, getCharacterMap, getCharacterCards, getCulture, getCultureNames, getStoryCardsByIds } from "@/lib/data";

export async function generateStaticParams() {
  return (await getCharacters()).map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const c = await getCharacter(id);
  if (!c) return { title: "Character not found" };
  return {
    title: `${c.name} — ${c.role}`,
    description: c.intro,
    alternates: { canonical: `/characters/${c.id}` },
    openGraph: { type: "profile", title: c.name, description: c.intro, url: `/characters/${c.id}` },
  };
}

export default async function CharacterPage({ params }) {
  const { id } = await params;
  const c = await getCharacter(id);
  if (!c) notFound();
  const linkedIds = c.relationships.map((r) => r.characterId).filter(Boolean);
  const [culture, names, linked, stories, related] = await Promise.all([
    getCulture(c.culture),
    getCultureNames(),
    getCharacterMap(linkedIds),
    getStoryCardsByIds(c.storyIds),
    getCharacterCards(c.relatedCharacterIds),
  ]);
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="label text-brown">
        <Link href="/characters" className="hover:text-terracotta">Characters</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span>{c.name}</span>
      </nav>

      <header className="mt-6 grid items-center gap-10 md:grid-cols-[auto_1fr]">
        <div className="relative mx-auto">
          <div className="relative h-80 w-64 overflow-hidden border-2 border-ink shadow-ink-lg sm:h-96 sm:w-80" style={{ backgroundColor: accentColors[c.accent], borderRadius: "50% 50% 46% 54% / 42% 44% 56% 58%" }}>
            <div className="absolute inset-0 dots opacity-50" aria-hidden="true" />
            <Illustration name={c.illustration} accent={c.accent === "mustard" ? "terracotta" : "mustard"} title={`Portrait of ${c.name}`} className="relative h-full w-full pt-6" />
          </div>
          <Star className="absolute -right-3 top-6 h-9 w-9 text-mustard" filled />
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 -rotate-2 whitespace-nowrap rounded-full border-2 border-ink bg-paper px-4 py-1 font-hand text-xl">{c.epithet}</span>
        </div>
        <div>
          <div className="flex flex-wrap gap-2">
            <Stamp color="paper">{culture?.label}</Stamp>
            {c.kind === "creature" && <Stamp color="sage">Creature</Stamp>}
            {c.living && <Stamp color="mustard">Living tradition</Stamp>}
          </div>
          <h1 className="mt-4 font-display text-[clamp(3rem,8vw,5.5rem)] font-semibold leading-[0.9]">{c.name}</h1>
          {c.altNames?.length > 0 && <p className="mt-2 text-brown">Also known as <em>{c.altNames.join(", ")}</em></p>}
          <p className="mt-4 font-display text-2xl italic">{c.role}</p>
          <p className="mt-4 max-w-2xl text-xl leading-relaxed">{c.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <BookmarkButton id={c.id} />
            {c.source && <span className="label text-brown">Found in: {c.source}</span>}
          </div>
          {c.living && (
            <p className="mt-5 max-w-2xl text-brown">This figure is part of a living religious or cultural tradition and is honoured by people today.</p>
          )}
        </div>
      </header>

      {c.attributes?.length > 0 && (
        <section aria-labelledby="attributes" className="mt-20">
          <h2 id="attributes" className="font-display text-3xl font-semibold">Powers & attributes</h2>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.attributes.map((a, i) => (
              <div key={a.label} className={`sketch-soft bg-paper-light p-5 shadow-ink-sm ${i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"}`}>
                <dt><Label tone="terracotta">{a.label}</Label></dt>
                <dd className="mt-2 text-lg leading-snug">{a.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {c.relationships?.length > 0 && (
        <section aria-labelledby="relationships" className="mt-20">
          <div className="flex items-center gap-4">
            <h2 id="relationships" className="font-display text-3xl font-semibold">Relationships</h2>
            <Note className="hidden text-xl sm:inline-block">solid line = has a profile</Note>
          </div>
          <div className="mt-8">
            <RelationshipMap character={c} relationships={c.relationships} characterMap={linked} />
          </div>
        </section>
      )}

      {stories.length > 0 && (
        <section aria-labelledby="stories" className="mt-20">
          <h2 id="stories" className="font-display text-3xl font-semibold">Important stories</h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((s, i) => (
              <StoryCard key={s.id} story={s} cultureName={names[s.culture]} tilt={i % 2 ? 1 : -1} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-20 sketch-alt bg-paper-light px-4 py-10 sm:px-8">
          <h2 id="related" className="font-display text-3xl font-semibold">Related characters</h2>
          <ul className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {related.map((r) => (
              <li key={r.id}><CharacterCard character={r} size="sm" cultureName={names[r.culture]} /></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
