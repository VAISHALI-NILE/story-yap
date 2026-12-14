import { isDatabaseConfigured } from "@/lib/db";
import { json } from "@/lib/api";

// Server-side copy of a guest library, keyed by the random guest id the
// browser generates. Requires DATABASE_URL; without it the endpoint answers
// 503 and the browser keeps using local storage only.
export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ID = /^[a-z0-9-]{1,80}$/;

function unavailable() {
  return json({ error: "Library sync is not configured on this server (no DATABASE_URL)." }, { status: 503 });
}

function guestIdFrom(request) {
  const id = request.headers.get("x-guest-id") ?? "";
  return UUID.test(id) ? id : null;
}

export async function GET(request) {
  if (!isDatabaseConfigured()) return unavailable();
  const guestId = guestIdFrom(request);
  if (!guestId) return json({ error: "Missing or invalid x-guest-id header" }, { status: 400 });
  const { getPrisma } = await import("@/lib/db");
  const db = getPrisma();
  const [items, progress] = await Promise.all([
    db.libraryItem.findMany({ where: { guestId }, orderBy: { createdAt: "desc" } }),
    db.readingProgress.findMany({ where: { guestId } }),
  ]);
  return json({
    guestId,
    savedStories: items.filter((i) => i.kind === "story").map((i) => ({ id: i.refId, at: i.createdAt })),
    bookmarkedCharacters: items.filter((i) => i.kind === "character").map((i) => ({ id: i.refId, at: i.createdAt })),
    progress: Object.fromEntries(progress.map((p) => [p.storyId, { chapter: p.chapter, percent: p.percent, updatedAt: p.updatedAt }])),
  });
}

// PUT replaces the guest's saved items and merges progress.
export async function PUT(request) {
  if (!isDatabaseConfigured()) return unavailable();
  const guestId = guestIdFrom(request);
  if (!guestId) return json({ error: "Missing or invalid x-guest-id header" }, { status: 400 });
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, { status: 400 });
  }
  const pick = (list) => (Array.isArray(list) ? list.map((x) => x?.id).filter((id) => ID.test(id ?? "")).slice(0, 500) : []);
  const stories = pick(body.savedStories);
  const characters = pick(body.bookmarkedCharacters);
  const progress = Object.entries(body.progress ?? {})
    .filter(([id, p]) => ID.test(id) && Number.isInteger(p?.chapter) && typeof p?.percent === "number")
    .slice(0, 500);

  const { getPrisma } = await import("@/lib/db");
  const db = getPrisma();
  await db.$transaction([
    db.libraryItem.deleteMany({ where: { guestId } }),
    db.libraryItem.createMany({
      data: [
        ...stories.map((refId) => ({ guestId, kind: "story", refId })),
        ...characters.map((refId) => ({ guestId, kind: "character", refId })),
      ],
      skipDuplicates: true,
    }),
    ...progress.map(([storyId, p]) =>
      db.readingProgress.upsert({
        where: { guestId_storyId: { guestId, storyId } },
        create: { guestId, storyId, chapter: p.chapter, percent: Math.max(0, Math.min(100, p.percent)) },
        update: { chapter: p.chapter, percent: Math.max(0, Math.min(100, p.percent)) },
      }),
    ),
  ]);
  return json({ ok: true, saved: stories.length + characters.length, progress: progress.length });
}
