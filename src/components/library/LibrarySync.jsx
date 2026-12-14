"use client";
import { useEffect, useRef } from "react";
import { useLibrary } from "@/lib/library-store";

// Pushes the guest library to /api/library when the server says a database
// is available. Silent no-op otherwise — local storage stays the source of truth.
export default function LibrarySync() {
  const lib = useLibrary();
  const enabled = useRef(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/health")
      .then((r) => (r.ok ? r.json() : null))
      .then((h) => {
        if (alive) enabled.current = Boolean(h?.librarySync);
      })
      .catch(() => {
        if (alive) enabled.current = false;
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!lib.guestId) return;
    const t = setTimeout(() => {
      if (!enabled.current) return;
      fetch("/api/library", {
        method: "PUT",
        headers: { "content-type": "application/json", "x-guest-id": lib.guestId },
        body: JSON.stringify({ savedStories: lib.savedStories, bookmarkedCharacters: lib.bookmarkedCharacters, progress: lib.progress }),
        keepalive: true,
      }).catch(() => {});
    }, 2000);
    return () => clearTimeout(t);
  }, [lib]);

  return null;
}
