"use client";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { useLibrary, toggleBookmarkedCharacter, toggleSavedStory, isBookmarked, isSaved } from "@/lib/library-store";

// Save a story or bookmark a character in the guest library.
export default function BookmarkButton({ id, kind = "character", className = "" }) {
  const lib = useLibrary();
  const on = kind === "character" ? isBookmarked(lib, id) : isSaved(lib, id);
  const toggle = () => (kind === "character" ? toggleBookmarkedCharacter(id) : toggleSavedStory(id));
  const labels = kind === "character" ? ["Bookmark character", "Bookmarked"] : ["Save story", "Saved"];
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      className={`inline-flex min-h-11 items-center gap-2 sketch-pill px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition hover:-translate-y-0.5 ${on ? "bg-mustard" : "bg-paper-light"} ${className}`}
    >
      {on ? <BookmarkCheck className="h-4 w-4 text-terracotta" /> : <Bookmark className="h-4 w-4" />}
      {on ? labels[1] : labels[0]}
    </button>
  );
}
