import { getStory, getRelatedStories } from "@/lib/data";
import { handle, json, notFound } from "@/lib/api";

// GET /api/stories/:slug — full story with chapters and blocks.
export async function GET(_request, { params }) {
  return handle(async () => {
    const { slug } = await params;
    const story = await getStory(slug);
    if (!story) return notFound("Story");
    const related = await getRelatedStories(story, 3);
    return json({ story, related });
  });
}
