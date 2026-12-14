import { searchContent } from "@/lib/data";
import { handle, json } from "@/lib/api";

// GET /api/search?q=trickster — stories, characters and collections.
export async function GET(request) {
  return handle(async () => {
    const q = (new URL(request.url).searchParams.get("q") ?? "").slice(0, 100);
    if (!q.trim()) return json({ query: q, results: [] });
    return json({ query: q, results: await searchContent(q, 20) });
  });
}
