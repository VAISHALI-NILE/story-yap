"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Trash2 } from "lucide-react";
import { useLibrary, clearHistory, toggleSavedStory, toggleBookmarkedCharacter } from "@/lib/library-store";
import StoryCover from "../illustrations/StoryCover";
import CharacterCard from "../cards/CharacterCard";
import { ButtonLink } from "../ui/Button";
import { Label, Note } from "../ui/Label";
import Illustration from "../illustrations/Illustration";

const subscribeNoop = () => () => {};
function useHydrated() {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}

function Shelf({ id, title, note, children, empty, isEmpty }) {
  return (
    <section aria-labelledby={id} className="mt-16">
      <div className="flex items-baseline gap-4 border-b-2 border-dashed border-ink/30 pb-3">
        <h2 id={id} className="font-display text-3xl font-semibold">{title}</h2>
        {note && <Note className="hidden text-xl sm:inline-block">{note}</Note>}
      </div>
      {isEmpty ? <div className="mt-6 text-brown">{empty}</div> : <div className="mt-8">{children}</div>}
    </section>
  );
}

function StoryRow({ story, children }) {
  return (
    <li className="flex items-center gap-4">
      <StoryCover cover={story.cover} className="h-20 w-20 shrink-0" />
      <div className="min-w-0 flex-1">
        <Link href={`/stories/${story.slug}`} className="font-display text-xl font-semibold leading-tight hover:text-terracotta">{story.title}</Link>
        <p className="label mt-1 text-brown">{story.readingTime} min read</p>
        {children}
      </div>
    </li>
  );
}

export default function LibraryClient({ stories, characters }) {
  const hydrated = useHydrated();
  const lib = useLibrary();
  const storyMap = Object.fromEntries(stories.map((s) => [s.id, s]));
  const charMap = Object.fromEntries(characters.map((c) => [c.id, c]));

  if (!hydrated) return <p className="py-20 text-center font-hand text-2xl text-brown">Dusting the shelves…</p>;

  const saved = lib.savedStories.map((s) => storyMap[s.id]).filter(Boolean);
  const bookmarked = lib.bookmarkedCharacters.map((c) => charMap[c.id]).filter(Boolean);
  const inProgress = lib.history
    .map((h) => storyMap[h.id])
    .filter((s) => s && (lib.progress[s.id]?.percent ?? 0) > 0 && (lib.progress[s.id]?.percent ?? 0) < 98);
  const recent = lib.history.map((h) => ({ story: storyMap[h.id], at: h.at })).filter((x) => x.story);
  const nothing = !saved.length && !bookmarked.length && !recent.length;

  if (nothing) {
    return (
      <div className="mt-12 flex flex-col items-center gap-4 sketch bg-paper-light px-6 py-16 text-center">
        <Illustration name="scroll" className="h-36 w-36" />
        <p className="font-display text-3xl font-semibold">Your shelves are empty.</p>
        <p className="max-w-md text-brown">Save stories with the bookmark button while you read, and bookmark characters you want to remember. Everything stays on this device.</p>
        <ButtonLink href="/random" prefetch={false}>Find me a story</ButtonLink>
      </div>
    );
  }

  return (
    <>
      <Shelf id="continue" title="Continue reading" note="right where you left off" isEmpty={!inProgress.length} empty="Nothing half-read. Impressive.">
        <ul className="grid gap-6 md:grid-cols-2">
          {inProgress.map((s) => {
            const p = lib.progress[s.id];
            return (
              <StoryRow key={s.id} story={s}>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full border-2 border-ink bg-paper" role="progressbar" aria-valuenow={p.percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.title} progress`}>
                    <div className="h-full bg-mustard" style={{ width: `${p.percent}%` }} />
                  </div>
                  <Link href={`/stories/${s.slug}?chapter=${p.chapter + 1}`} className="font-mono text-xs uppercase tracking-[0.12em] underline decoration-wavy decoration-terracotta underline-offset-4">Resume</Link>
                </div>
              </StoryRow>
            );
          })}
        </ul>
      </Shelf>

      <Shelf id="saved" title="Saved stories" isEmpty={!saved.length} empty="Tap the bookmark in the reading bar to save a story here.">
        <ul className="grid gap-6 md:grid-cols-2">
          {saved.map((s) => (
            <StoryRow key={s.id} story={s}>
              <button type="button" onClick={() => toggleSavedStory(s.id)} className="mt-1 inline-flex min-h-9 items-center gap-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-brown hover:text-terracotta">
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            </StoryRow>
          ))}
        </ul>
      </Shelf>

      <Shelf id="characters" title="Bookmarked characters" isEmpty={!bookmarked.length} empty="Bookmark characters from their profile or from a character card inside a story.">
        <ul className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-6">
          {bookmarked.map((c) => (
            <li key={c.id} className="text-center">
              <CharacterCard character={c} size="sm" />
              <button type="button" onClick={() => toggleBookmarkedCharacter(c.id)} className="mt-1 min-h-9 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-brown hover:text-terracotta">Remove</button>
            </li>
          ))}
        </ul>
      </Shelf>

      <Shelf id="recent" title="Recently explored" isEmpty={!recent.length} empty="Stories you open will appear here.">
        <ul className="grid gap-6 md:grid-cols-2">
          {recent.slice(0, 10).map(({ story, at }) => (
            <StoryRow key={story.id} story={story}>
              <Label className="mt-1 block">Opened {new Date(at).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</Label>
            </StoryRow>
          ))}
        </ul>
        <button type="button" onClick={clearHistory} className="mt-8 inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-brown hover:text-terracotta">
          <Trash2 className="h-4 w-4" /> Clear history & progress
        </button>
      </Shelf>
    </>
  );
}
