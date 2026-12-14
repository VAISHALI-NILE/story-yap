import { NextResponse } from "next/server";
import { getStoryCards } from "@/lib/data";

// "Find me a story": redirect to a random published story.
export const dynamic = "force-dynamic";

export async function GET(request) {
  const stories = await getStoryCards();
  const from = new URL(request.url).searchParams.get("not");
  const pool = stories.filter((s) => s.slug !== from);
  const pick = pool[Math.floor(Math.random() * pool.length)] ?? stories[0];
  return NextResponse.redirect(new URL(pick ? `/stories/${pick.slug}` : "/explore", request.url), 307);
}
