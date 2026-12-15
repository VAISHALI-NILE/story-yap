import { Suspense } from "react";
import ExploreClient from "@/components/explore/ExploreClient";
import SectionHeading from "@/components/ui/SectionHeading";
import CollectionCard from "@/components/cards/CollectionCard";
import { getStoryCards, getCultures, getTopics, getCollections } from "@/lib/data";

export const metadata = {
  title: "Explore the archive",
  description: "Browse illustrated stories by culture and topic — Indian, Greek, Japanese, Norse and Egyptian mythology, world folklore, epics and the origins of famous expressions.",
  alternates: { canonical: "/explore" },
};

export default async function ExplorePage() {
  const [stories, cultures, topics, collections] = await Promise.all([getStoryCards(), getCultures(), getTopics(), getCollections()]);
  const minutesFor = (ids) => ids.reduce((sum, id) => sum + (stories.find((s) => s.id === id)?.readingTime ?? 0), 0);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading as="h1" kicker="The archive" title="Explore every story" intro="Wander by culture, by topic, or by how many minutes you've got. Everything here is short, illustrated and sourced." note="start with a fox?" />
      <div className="mt-12">
        <Suspense fallback={<p className="py-20 text-center font-gloss text-2xl text-sepia">Opening the archive…</p>}>
          <ExploreClient stories={stories} cultures={cultures} topics={topics} />
        </Suspense>
      </div>
      <section className="mt-28" aria-labelledby="explore-collections">
        <SectionHeading kicker="Reading paths" id="explore-collections" title="Featured collections" />
        <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {collections.slice(3, 6).map((c) => (
            <CollectionCard key={c.id} collection={c} storyCount={c.storyIds.length} minutes={minutesFor(c.storyIds)} />
          ))}
        </div>
      </section>
    </div>
  );
}
