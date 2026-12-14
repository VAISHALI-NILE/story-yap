import { notFound } from "next/navigation";
import Link from "next/link";
import Illustration, { accentColors } from "@/components/illustrations/Illustration";
import StoryCard from "@/components/cards/StoryCard";
import CollectionCard from "@/components/cards/CollectionCard";
import { ButtonLink } from "@/components/ui/Button";
import { Label, Note, Stamp } from "@/components/ui/Label";
import { getCollection, getCollections, getStoryCardsByIds, getStoryCards, getCultureNames } from "@/lib/data";

export async function generateStaticParams() {
  return (await getCollections()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = await getCollection(slug);
  if (!c) return { title: "Collection not found" };
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: `/collections/${c.slug}` },
    openGraph: { title: c.title, description: c.description, url: `/collections/${c.slug}` },
  };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const c = await getCollection(slug);
  if (!c) notFound();
  const [stories, names, all, allStories] = await Promise.all([getStoryCardsByIds(c.storyIds), getCultureNames(), getCollections(), getStoryCards()]);
  const minutes = stories.reduce((n, s) => n + s.readingTime, 0);
  const others = all.filter((x) => x.id !== c.id).slice(0, 3);
  const minutesFor = (ids) => ids.reduce((sum, id) => sum + (allStories.find((s) => s.id === id)?.readingTime ?? 0), 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="label text-brown">
        <Link href="/collections" className="hover:text-terracotta">Collections</Link>
      </nav>
      <header className="mt-6 grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <Label tone="terracotta">Collection</Label>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[0.95]">{c.title}</h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed">{c.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Stamp color="mustard">{stories.length} {stories.length === 1 ? "story" : "stories"}</Stamp>
            <Stamp>About {minutes} minutes in total</Stamp>
          </div>
          {stories[0] && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href={`/stories/${stories[0].slug}`}>Start with chapter one</ButtonLink>
              {c.note && <Note className="text-xl">({c.note})</Note>}
            </div>
          )}
        </div>
        <div className="relative mx-auto h-64 w-64 rotate-3 overflow-hidden sketch-soft shadow-ink-lg sm:h-80 sm:w-80" style={{ backgroundColor: accentColors[c.accent] }}>
          <div className="absolute inset-0 hatch opacity-40" aria-hidden="true" />
          <Illustration name={c.illustration} title={`Cover of ${c.title}`} accent={c.accent === "mustard" ? "terracotta" : "mustard"} className="relative h-full w-full p-6" />
        </div>
      </header>

      <section aria-labelledby="in-this-collection" className="mt-20">
        <h2 id="in-this-collection" className="font-display text-3xl font-semibold">In this collection</h2>
        <ol className="mt-8 space-y-10 border-l-2 border-dashed border-ink pl-6 sm:pl-10">
          {stories.map((s, i) => (
            <li key={s.id} className="relative">
              <span className="absolute -left-[2.35rem] top-2 grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-mustard font-mono text-xs sm:-left-[3.35rem]">{i + 1}</span>
              <StoryCard story={s} cultureName={names[s.culture]} variant="row" index={i + 1} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="more-collections" className="mt-24">
        <h2 id="more-collections" className="font-display text-3xl font-semibold">More collections</h2>
        <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <CollectionCard key={o.id} collection={o} storyCount={o.storyIds.length} minutes={minutesFor(o.storyIds)} />
          ))}
        </div>
      </section>
    </div>
  );
}
