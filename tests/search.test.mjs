import { test } from "node:test";
import assert from "node:assert/strict";
import { normalize, scoreDocument, filterStories, searchEverything } from "../src/lib/search.js";
import { parseInline, paragraphs, plainText } from "../src/lib/annotations.js";
import { toStoryCard } from "../src/lib/data/shape.js";
import { stories, characters, collections, cultures } from "../src/content/index.js";

const cards = stories.map(toStoryCard);
const names = Object.fromEntries(cultures.map((c) => [c.id, c.name]));

test("normalize strips accents and Norse letters", () => {
  assert.equal(normalize("Ragnarök"), "ragnarok");
  assert.equal(normalize("Þrymskviða"), "thrymskvida");
  assert.equal(normalize("“Achilles' Heel”"), "achilles heel");
});

test("scoreDocument requires every term to match", () => {
  assert.ok(scoreDocument([["The Tragedy of Karna", 5]], "karna tragedy") > 0);
  assert.equal(scoreDocument([["The Tragedy of Karna", 5]], "karna medusa"), 0);
});

test("filter by culture and topic", () => {
  assert.ok(filterStories(cards, { culture: "greece" }).every((s) => s.culture === "greece"));
  const folklore = filterStories(cards, { topic: "folklore" });
  assert.ok(folklore.length >= 3);
  assert.ok(folklore.every((s) => s.category === "folklore" || s.topics.includes("folklore")));
});

test("search finds stories by title, tag, character and accent-free spelling", () => {
  assert.equal(filterStories(cards, { q: "karna" }, names)[0].id, "karna");
  assert.ok(filterStories(cards, { q: "ragnarok" }, names).some((s) => s.id === "ragnarok"));
  assert.ok(filterStories(cards, { q: "trickster" }, names).some((s) => s.id === "loki"));
  assert.equal(filterStories(cards, { q: "zzzz" }, names).length, 0);
});

test("sorting and length filters", () => {
  const shortest = filterStories(cards, { sort: "shortest" });
  for (let i = 1; i < shortest.length; i++) assert.ok(shortest[i - 1].readingTime <= shortest[i].readingTime);
  assert.ok(filterStories(cards, { length: "quick" }).every((s) => s.readingTime <= 3));
  const az = filterStories(cards, { sort: "az" }).map((s) => s.title);
  assert.deepEqual(az, [...az].sort((a, b) => a.localeCompare(b)));
});

test("searchEverything returns characters and collections", () => {
  const r = searchEverything({ stories: cards, characters, collections }, "loki", names);
  assert.equal(r[0].type, "character");
  assert.ok(r.some((x) => x.type === "story"));
  assert.ok(searchEverything({ stories: cards, characters, collections }, "expressions", names).some((x) => x.type === "collection"));
});

test("inline annotation markup parses", () => {
  const t = parseInline("Meet [[Kunti|Karna's mother.]] and read *Rashmirathi*.");
  assert.deepEqual(t.map((x) => x.type), ["text", "annotation", "text", "em", "text"]);
  assert.equal(t[1].term, "Kunti");
  assert.equal(plainText("A [[term|note]] here"), "A term here");
  assert.equal(paragraphs("one\n\ntwo\n\n\nthree").length, 3);
});
