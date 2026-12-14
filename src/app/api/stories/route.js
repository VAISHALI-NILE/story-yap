import { getStoryCards } from "@/lib/data";
import { handle, json } from "@/lib/api";

// GET /api/stories?culture=greece&topic=folklore&q=moon&sort=shortest&length=quick
export async function GET(request) {
  return handle(async () => {
    const sp = new URL(request.url).searchParams;
    const opts = Object.fromEntries(["culture", "topic", "q", "sort", "length"].map((k) => [k, sp.get(k) ?? undefined]).filter(([, v]) => v));
    const stories = await getStoryCards(opts);
    return json({ count: stories.length, stories });
  });
}
