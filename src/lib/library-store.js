"use client";
// Guest library, persisted in localStorage. Designed so a signed-in user
// store can replace it later: every mutation goes through `update()`, and
// the shape is plain JSON that /api/library can persist per guest id.
import { useSyncExternalStore } from "react";

const KEY = "littlelore:library:v1";
const EVENT = "littlelore:library";
const MAX_HISTORY = 30;

const empty = () => ({
  guestId: null,
  savedStories: [], // [{ id, at }]
  bookmarkedCharacters: [], // [{ id, at }]
  progress: {}, // { [storyId]: { chapter, percent, updatedAt } }
  history: [], // [{ id, at }] most recent first
});

let cache = null;
let cacheRaw = null;

function read() {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  let raw = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    raw = null;
  }
  if (raw === cacheRaw && cache) return cache;
  cacheRaw = raw;
  try {
    cache = raw ? { ...empty(), ...JSON.parse(raw) } : empty();
  } catch {
    cache = empty();
  }
  return cache;
}

const SERVER_SNAPSHOT = Object.freeze(empty());

function write(next) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked (private mode): keep working in memory.
    cache = next;
    cacheRaw = null;
  }
  window.dispatchEvent(new Event(EVENT));
}

export function update(fn) {
  const current = read();
  const next = fn(structuredClone(current));
  if (!next.guestId) next.guestId = crypto.randomUUID();
  write(next);
  return next;
}

function subscribe(callback) {
  const onStorage = (e) => {
    if (!e.key || e.key === KEY) callback();
  };
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLibrary() {
  return useSyncExternalStore(subscribe, read, () => SERVER_SNAPSHOT);
}

// ---------------------------------------------------------------- actions
const now = () => new Date().toISOString();

export function toggleSavedStory(id) {
  return update((lib) => {
    const has = lib.savedStories.some((s) => s.id === id);
    lib.savedStories = has ? lib.savedStories.filter((s) => s.id !== id) : [{ id, at: now() }, ...lib.savedStories];
    return lib;
  });
}

export function toggleBookmarkedCharacter(id) {
  return update((lib) => {
    const has = lib.bookmarkedCharacters.some((s) => s.id === id);
    lib.bookmarkedCharacters = has
      ? lib.bookmarkedCharacters.filter((s) => s.id !== id)
      : [{ id, at: now() }, ...lib.bookmarkedCharacters];
    return lib;
  });
}

export function recordVisit(storyId) {
  return update((lib) => {
    lib.history = [{ id: storyId, at: now() }, ...lib.history.filter((h) => h.id !== storyId)].slice(0, MAX_HISTORY);
    return lib;
  });
}

export function recordProgress(storyId, chapter, percent) {
  return update((lib) => {
    lib.progress[storyId] = { chapter, percent: Math.round(percent), updatedAt: now() };
    return lib;
  });
}

export function clearHistory() {
  return update((lib) => {
    lib.history = [];
    lib.progress = {};
    return lib;
  });
}

export const isSaved = (lib, id) => lib.savedStories.some((s) => s.id === id);
export const isBookmarked = (lib, id) => lib.bookmarkedCharacters.some((s) => s.id === id);
