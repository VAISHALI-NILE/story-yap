// Content repository. Every page and API route reads content through these
// functions, never from src/content directly, so the backing store can be
// switched with CONTENT_SOURCE=static|database without touching the UI.
import { cache } from "react";
import { staticSource } from "./static-source.js";
import { toStoryCard, toCharacterCard, isPublished } from "./shape.js";
import { filterStories, searchEverything } from "../search.js";

export const contentSourceName = process.env.CONTENT_SOURCE === "database" ? "database" : "static";

let sourcePromise;
function source() {
  if (!sourcePromise) {
    sourcePromise =
      contentSourceName === "database"
        ? import("./database-source.js").then((m) => m.databaseSource)
        : Promise.resolve(staticSource);
  }
  return sourcePromise;
}

// ------------------------------------------------------------- taxonomy
export const getCultures = cache(async () => (await source()).listCultures());
export const getTopics = cache(async () => (await source()).listTopics());

export const getCultureNames = cache(async () => {
  const cultures = await getCultures();
  return Object.fromEntries(cultures.map((c) => [c.id, c.name]));
});

export async function getCulture(id) {
  return (await getCultures()).find((c) => c.id === id) ?? null;
}

// --------------------------------------------------------------- stories
const getPublishedStories = cache(async () => (await (await source()).listStories()).filter(isPublished));

export async function getStoryCards(opts = {}) {
  const [stories, names] = await Promise.all([getPublishedStories(), getCultureNames()]);
  const cards = stories.map(toStoryCard);
  return Object.keys(opts).length ? filterStories(cards, opts, names) : cards;
}

export const getStory = cache(async (slugOrId) => {
  const story = await (await source()).findStory(slugOrId);
  return isPublished(story) ? story : null;
});

export async function getStoryCardsByIds(ids = []) {
  const cards = await getStoryCards();
  const map = new Map(cards.map((c) => [c.id, c]));
  return ids.map((id) => map.get(id)).filter(Boolean);
}

export async function getFeaturedStories() {
  return (await getStoryCards()).filter((s) => s.featured);
}

// Related stories: explicit links first, then same culture, then shared topics.
export async function getRelatedStories(story, limit = 3) {
  const cards = await getStoryCards();
  const picked = new Map();
  for (const id of story.relatedStories ?? []) {
    const c = cards.find((x) => x.id === id);
    if (c) picked.set(c.id, c);
  }
  const rest = cards
    .filter((c) => c.id !== story.id && !picked.has(c.id))
    .map((c) => ({
      c,
      score: (c.culture === story.culture ? 2 : 0) + c.topics.filter((t) => (story.topics ?? []).includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score);
  for (const { c } of rest) picked.set(c.id, c);
  return [...picked.values()].slice(0, limit);
}

// ------------------------------------------------------------ characters
const getAllCharacters = cache(async () => (await source()).listCharacters());

export async function getCharacters() {
  return getAllCharacters();
}
export async function getCharacterCards(ids) {
  const all = await getAllCharacters();
  const list = ids ? ids.map((id) => all.find((c) => c.id === id)).filter(Boolean) : all;
  return list.map(toCharacterCard);
}
export const getCharacter = cache(async (id) => (await source()).findCharacter(id));

// Characters keyed by id — used by the story reader for character cards.
export async function getCharacterMap(ids) {
  const all = await getAllCharacters();
  const wanted = ids ? new Set(ids) : null;
  return Object.fromEntries(all.filter((c) => !wanted || wanted.has(c.id)).map((c) => [c.id, c]));
}

// ----------------------------------------------------------- collections
export const getCollections = cache(async () => (await source()).listCollections());
export const getCollection = cache(async (slug) => (await source()).findCollection(slug));

export async function getCollectionsForStory(storyId) {
  return (await getCollections()).filter((c) => c.storyIds.includes(storyId));
}

// ------------------------------------------------------------ discovery
export const getDiscoveries = cache(async () => (await source()).listDiscoveries());

// Pick the discovery of the day (UTC), deterministic for a given date.
export async function getDiscoveryOfTheDay(date = new Date()) {
  const list = await getDiscoveries();
  if (!list.length) return null;
  const day = Math.floor(date.getTime() / 86_400_000);
  return { index: day % list.length, list };
}

// --------------------------------------------------------------- search
export async function searchContent(query, limit) {
  const [stories, characters, collections, names] = await Promise.all([
    getStoryCards(),
    getAllCharacters(),
    getCollections(),
    getCultureNames(),
  ]);
  return searchEverything({ stories, characters, collections }, query, names, limit);
}

// Lightweight index for the client-side search dialog.
export async function getSearchIndex() {
  const [stories, characters, collections, names] = await Promise.all([
    getStoryCards(),
    getAllCharacters(),
    getCollections(),
    getCultureNames(),
  ]);
  return {
    cultureNames: names,
    stories: stories.map(({ id, slug, title, subtitle, hook, culture, category, topics, tags, readingTime, cover, characters: ch }) => ({
      id, slug, title, subtitle, hook, culture, category, topics, tags, readingTime, cover, characters: ch,
    })),
    characters: characters.map(({ id, name, altNames, role, epithet, culture, illustration, accent }) => ({
      id, name, altNames, role, epithet, culture, illustration, accent,
    })),
    collections: collections.map(({ id, slug, title, description, storyIds, illustration, accent }) => ({
      id, slug, title, description, storyIds, illustration, accent,
    })),
  };
}
