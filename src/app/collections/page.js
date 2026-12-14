import SectionHeading from "@/components/ui/SectionHeading";
import CollectionCard from "@/components/cards/CollectionCard";
import { getCollections, getStoryCards } from "@/lib/data";

export const metadata = {
  title: "Collections",
  description: "Curated reading paths: stories from the Mahabharata, the world of Greek gods, Norse myth, tricksters of the world and the stories behind famous expressions.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const [collections, stories] = await Promise.all([getCollections(), getStoryCards()]);
  const minutesFor = (ids) => ids.reduce((sum, id) => sum + (stories.find((s) => s.id === id)?.readingTime ?? 0), 0);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading as="h1" kicker="Reading paths" title="Collections" intro="Small anthologies, put together by our editors. Read them in order, or dip in anywhere." note="perfect for a long commute" />
      <div className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((c, i) => (
          <CollectionCard key={c.id} collection={c} storyCount={c.storyIds.length} minutes={minutesFor(c.storyIds)} className={i % 3 === 1 ? "lg:mt-10" : ""} />
        ))}
      </div>
    </div>
  );
}
