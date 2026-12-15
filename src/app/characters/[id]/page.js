import { notFound } from "next/navigation";
import Link from "next/link";
import Illustration, { accentColors } from "@/components/illustrations/Illustration";
import RelationshipMap from "@/components/characters/RelationshipMap";
import BookmarkButton from "@/components/characters/BookmarkButton";
import StoryCard from "@/components/cards/StoryCard";
import CharacterCard from "@/components/cards/CharacterCard";
import { Label, Note, Stamp } from "@/components/ui/Label";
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
      <nav aria-label="Breadcrumb" className="label text-sepia">
        <Link href="/characters" className="hover:text-oxblood">Characters</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span>{c.name}</span>
      </nav>

      <header className="mt-6 grid items-center gap-10 md:grid-cols-[auto_1fr]">
        <div className="relative mx-auto">
          <div className="niche relative h-80 w-64 overflow-hidden shadow-mount-lg sm:h-96 sm:w-80" style={{ backgroundColor: accentColors[c.accent] }}>
            <div className="absolute inset-0 dots opacity-50" aria-hidden="true" />
            <Illustration name={c.illustration} accent={c.accent === "gold" ? "oxblood" : "gold"} title={`Portrait of ${c.name}`} className="relative h-full w-full pt-6" plate priority sizes="320px" />
          </div>
                    <span className="absolute -bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap border border-ink bg-paper px-4 py-1 font-gloss italic text-lg">{c.epithet}</span>
        </div>
        <div>
          <div className="flex flex-wrap gap-2">
            <Stamp color="paper">{culture?.label}</Stamp>
            {c.kind === "creature" && <Stamp color="verdigris">Creature</Stamp>}
            {c.living && <Stamp color="gold">Living tradition</Stamp>}
          </div>
          <h1 className="mt-4 font-display text-[clamp(3rem,8vw,5.5rem)] font-semibold leading-[0.9]">{c.name}</h1>
          {c.altNames?.length > 0 && <p className="mt-2 text-sepia">Also known as <em>{c.altNames.join(", ")}</em></p>}
          <p className="mt-4 font-display text-2xl italic">{c.role}</p>
          <p className="mt-4 max-w-2xl text-xl leading-relaxed">{c.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <BookmarkButton id={c.id} />
            {c.source && <span className="label text-sepia">Found in: {c.source}</span>}
          </div>
          {c.living && (
            <p className="mt-5 max-w-2xl text-sepia">This figure is part of a living religious or cultural tradition and is honoured by people today.</p>
          )}
        </div>
      </header>

      {c.attributes?.length > 0 && (
        <section aria-labelledby="attributes" className="mt-20">
          <h2 id="attributes" className="font-display text-3xl font-semibold">Powers & attributes</h2>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.attributes.map((a, i) => (
              <div key={a.label} className={`frame bg-paper-light p-5 shadow-mount-sm`}>
                <dt><Label tone="oxblood">{a.label}</Label></dt>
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
              <StoryCard key={s.id} story={s} cultureName={names[s.culture]} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-20 frame bg-paper-light px-4 py-10 sm:px-8">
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
