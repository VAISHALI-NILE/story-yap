"use client";
import Link from "next/link";
import { useLibrary } from "@/lib/library-store";
import StoryCover from "../illustrations/StoryCover";
import { Label, Note } from "../ui/Label";

// Shows the reader's most recent unfinished story, if any (from the guest
// library in localStorage). Renders nothing for first-time visitors.
export default function ContinueReading({ stories }) {
  const lib = useLibrary();
  const map = Object.fromEntries(stories.map((s) => [s.id, s]));
  const recent = lib.history.map((h) => map[h.id]).filter(Boolean);
  const current = recent.find((s) => (lib.progress[s.id]?.percent ?? 0) < 98) ?? null;
  if (!current) return null;
  const p = lib.progress[current.id] ?? { percent: 0, chapter: 0 };
  return (
    <div className="mb-14 flex flex-col gap-5 frame bg-paper-light p-5 shadow-mount-sm sm:flex-row sm:items-center">
      <StoryCover cover={current.cover} className="h-24 w-24 shrink-0" />
      <div className="flex-1">
        <Label tone="oxblood">Pick up where you left off</Label>
        <h3 className="mt-1 font-display text-2xl font-semibold">{current.title}</h3>
        <div className="mt-3 h-3 w-full max-w-md overflow-hidden rounded-full border border-ink bg-paper" role="progressbar" aria-valuenow={p.percent} aria-valuemin={0} aria-valuemax={100} aria-label="Reading progress">
          <div className="h-full bg-gold" style={{ width: `${p.percent}%` }} />
        </div>
        <Note className="mt-1 text-lg">
          {p.percent}% read · chapter {p.chapter + 1} of {current.chapterCount}
        </Note>
      </div>
      <Link href={`/stories/${current.slug}?chapter=${p.chapter + 1}`} className="frame-pill bg-ink px-5 py-3 text-center font-caps text-xs uppercase tracking-[0.12em] text-paper">
        Continue reading
      </Link>
    </div>
  );
}
