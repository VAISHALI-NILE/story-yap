import Reveal from "@/components/motion/Reveal";
import Link from "next/link";
import Hero from "@/components/home/Hero";
import CultureRibbon from "@/components/home/CultureRibbon";
import TinyDiscovery from "@/components/home/TinyDiscovery";
import ContinueReading from "@/components/home/ContinueReading";
import SectionHeading from "@/components/ui/SectionHeading";
import CultureCard from "@/components/cards/CultureCard";
import StoryCard from "@/components/cards/StoryCard";
import CollectionCard from "@/components/cards/CollectionCard";
import CharacterCard from "@/components/cards/CharacterCard";
import { ButtonLink } from "@/components/ui/Button";
import { Note } from "@/components/ui/Label";
import { CurlyArrow } from "@/components/doodles/Doodles";
import { homeCategories } from "@/content/cultures";
import {
  getStoryCards,
  getFeaturedStories,
  getCultures,
  getCultureNames,
  getCollections,
  getCharacterCards,
  getDiscoveryOfTheDay,
} from "@/lib/data";
import { filterStories } from "@/lib/search";

// Re-render hourly so "today's tiny discovery" rolls over.
export const revalidate = 3600;

export default async function HomePage() {
  const [stories, featured, cultures, names, collections, cast, daily] = await Promise.all([
    getStoryCards(),
    getFeaturedStories(),
    getCultures(),
    getCultureNames(),
    getCollections(),
    getCharacterCards(["karna", "medusa", "loki", "amaterasu", "anubis", "anansi", "odin", "krishna"]),
    getDiscoveryOfTheDay(),
  ]);
  const minutesFor = (ids) => ids.reduce((sum, id) => sum + (stories.find((s) => s.id === id)?.readingTime ?? 0), 0);
  const storySlugs = Object.fromEntries(stories.map((s) => [s.id, s.slug]));
  const [lead, ...others] = featured;
  const sideStories = others.slice(0, 2);
  const moreStories = others.slice(2, 5);
  const usedCultures = new Set(stories.map((s) => s.culture));

  return (
    <>
      <Hero storyCount={stories.length} cultureCount={usedCultures.size} />
      <CultureRibbon cultures={cultures.slice(0, 8)} />

      {/* Pick your curiosity */}
      <Reveal as="section" className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8" aria-labelledby="curiosity">
        <SectionHeading number="1" kicker="Start anywhere" id="curiosity" title="Pick your curiosity" intro="Six doors into the archive. Each one opens onto gods, monsters, tricksters and the people who told their stories." note="no wrong answers here" />
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
          {homeCategories.map((cat, i) => (
            <Reveal key={cat.id} delay={(i % 3) * 0.12}>
            <CultureCard
              title={cat.title}
              blurb={cat.blurb}
              href={cat.href}
              illustration={cat.emblem}
              accent={cat.accent}
              count={filterStories(stories, cat.filter).length}
            />
            </Reveal>
          ))}
        </div>
      </Reveal>

      {/* Featured */}
      <Reveal as="section" className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="featured">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading number="2" kicker="This month's chapters" id="featured" title="Featured stories" />
          <ButtonLink href="/explore" variant="ghost">All stories →</ButtonLink>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
          {lead && (
            <div className="lg:col-span-6">
              <StoryCard story={lead} cultureName={names[lead.culture]} variant="feature" />
            </div>
          )}
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6">
            {sideStories.map((s, i) => (
              <StoryCard key={s.id} story={s} cultureName={names[s.culture]} />
            ))}
            <div className="relative sm:col-span-2 border-t border-dotted border-ink/30 pt-8">
              <Note className="absolute -top-4 left-2 bg-paper px-2 text-xl">
                also worth your bus ride
              </Note>
              <div className="space-y-7">
                {moreStories.map((s) => (
                  <StoryCard key={s.id} story={s} cultureName={names[s.culture]} variant="row" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Tiny discovery */}
      <Reveal as="section" className="mt-28 bg-verdigris/45 py-20 border-y border-ink" aria-labelledby="discovery">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading number="3" kicker="Thirty seconds, tops" id="discovery" title="Today's tiny discovery" align="center" className="mb-12" />
          {daily && <TinyDiscovery discoveries={daily.list} startIndex={daily.index} storySlugs={storySlugs} />}
        </div>
      </Reveal>

      {/* Continue exploring */}
      <Reveal as="section" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="continue">
        <ContinueReading stories={stories} />
        <SectionHeading number="4" kicker="Curated reading paths" id="continue" title="Continue exploring" intro="Collections group stories that belong together — by epic, by theme, or by the expressions they gave us." />
        <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {collections.slice(0, 3).map((c) => (
            <CollectionCard key={c.id} collection={c} storyCount={c.storyIds.length} minutes={minutesFor(c.storyIds)} />
          ))}
        </div>

        <div className="relative mt-24 frame bg-paper-light px-4 py-10 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl font-semibold">Meet the cast</h3>
              <p className="text-sepia">Heroes, gods, tricksters and one very old fox.</p>
            </div>
            <Link href="/characters" className="flex items-center gap-1 font-gloss text-2xl text-oxblood hover:underline">
              see everyone <CurlyArrow className="h-6 w-10" />
            </Link>
          </div>
          <ul className="no-scrollbar -mx-4 mt-8 flex snap-x gap-6 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-8">
            {cast.map((c) => (
              <li key={c.id} className="w-32 shrink-0 snap-start sm:w-auto">
                <CharacterCard character={c} size="sm" cultureName={names[c.culture]} />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </>
  );
}
