import { getCollection, getStoryCardsByIds } from "@/lib/data";
import { handle, json, notFound } from "@/lib/api";

export async function GET(_request, { params }) {
  return handle(async () => {
    const { slug } = await params;
    const collection = await getCollection(slug);
    if (!collection) return notFound("Collection");
    const stories = await getStoryCardsByIds(collection.storyIds);
    return json({ collection, stories, totalMinutes: stories.reduce((n, s) => n + s.readingTime, 0) });
  });
}
