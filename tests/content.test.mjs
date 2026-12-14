// Content integrity: every reference in the content resolves, every block
// is a known type, and sources follow the editorial rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stories, characters, collections, cultures, topics, discoveries, homeCategories } from "../src/content/index.js";

const BLOCK_TYPES = new Set(["narrative", "illustration", "comic", "character_card", "timeline", "quote", "fact", "callout", "highlight", "divider", "related_story"]);
const REQUIRED = ["id", "slug", "title", "hook", "culture", "category", "topics", "readingTime", "cover", "chapters", "characters", "relatedStories", "sources", "publicationStatus"];

const storyIds = new Set(stories.map((s) => s.id));
const characterIds = new Set(characters.map((c) => c.id));
const cultureIds = new Set(cultures.map((c) => c.id));
const topicIds = new Set(topics.map((t) => t.id));

// Illustration keys are read from the registry source files, so this test
// doesn't need a JSX loader.
const registrySrc =
  readFileSync(new URL("../src/components/illustrations/objects.jsx", import.meta.url), "utf8") +
  readFileSync(new URL("../src/components/illustrations/portrait.jsx", import.meta.url), "utf8");
const illustrationKeys = new Set([...registrySrc.matchAll(/^\s+"?([a-z-]+)"?: (?:\{|\(|[A-Z]\w*,|JarClosed)/gm)].map((m) => m[1]));
const hasIllustration = (k) => illustrationKeys.has(k);

test("there are at least 5 published stories across several cultures", () => {
  const published = stories.filter((s) => s.publicationStatus === "published");
  assert.ok(published.length >= 5);
  assert.ok(new Set(published.map((s) => s.culture)).size >= 5);
});

test("ids and slugs are unique", () => {
  for (const [name, list, key] of [["story id", stories, "id"], ["story slug", stories, "slug"], ["character", characters, "id"], ["collection", collections, "slug"]]) {
    const seen = new Set();
    for (const x of list) {
      assert.ok(!seen.has(x[key]), `duplicate ${name}: ${x[key]}`);
      seen.add(x[key]);
    }
  }
});

for (const s of stories) {
  test(`story "${s.id}" is well-formed`, () => {
    for (const k of REQUIRED) assert.ok(s[k] !== undefined, `missing ${k}`);
    assert.match(s.slug, /^[a-z0-9-]+$/);
    assert.ok(cultureIds.has(s.culture), `unknown culture ${s.culture}`);
    assert.ok(topicIds.has(s.category), `unknown category ${s.category}`);
    for (const t of s.topics) assert.ok(topicIds.has(t), `unknown topic ${t}`);
    assert.ok(s.readingTime >= 1 && s.readingTime <= 10);
    assert.ok(hasIllustration(s.cover.illustration), `cover illustration ${s.cover.illustration}`);
    for (const c of s.characters) assert.ok(characterIds.has(c), `unknown character ${c}`);
    for (const r of s.relatedStories) assert.ok(storyIds.has(r) && r !== s.id, `bad related story ${r}`);
    assert.ok(s.chapters.length >= 1);
    for (const ch of s.chapters) {
      assert.ok(ch.id && ch.title, "chapter needs id and title");
      assert.ok(ch.blocks.length >= 1, `empty chapter ${ch.id}`);
      for (const b of ch.blocks) {
        assert.ok(BLOCK_TYPES.has(b.type), `unknown block type ${b.type}`);
        if (b.type === "character_card") assert.ok(characterIds.has(b.characterId), `character_card ${b.characterId}`);
        if (b.type === "related_story") assert.ok(storyIds.has(b.storyId), `related_story ${b.storyId}`);
        if (b.type === "illustration") {
          assert.ok(hasIllustration(b.illustration), `illustration ${b.illustration}`);
          assert.ok(b.alt, "illustration blocks need alt text");
        }
        if (b.type === "comic") for (const p of b.panels) assert.ok(hasIllustration(p.illustration), `comic panel ${p.illustration}`);
        if (b.type === "quote") assert.ok(["paraphrase", "translation", "retelling"].includes(b.kind), "quotes must say what kind of quote they are");
        if (b.type === "narrative") {
          const opens = (b.content.match(/\[\[/g) || []).length;
          const closes = (b.content.match(/\]\]/g) || []).length;
          assert.equal(opens, closes, "unbalanced annotation markup");
        }
      }
    }
  });

  test(`story "${s.id}" follows the sourcing rules`, () => {
    assert.ok(s.sources.length >= 1, "published stories need at least one source");
    for (const src of s.sources) {
      assert.ok(src.title, "source needs a title");
      assert.ok(["primary", "translation", "secondary", "retelling"].includes(src.type), `source type ${src.type}`);
      // Links are only added after an editor has verified them.
      if (src.url) assert.ok(s.editorial?.status === "reviewed", "unreviewed stories must not carry unverified links");
    }
    assert.ok(s.editorial?.status, "editorial status required");
  });
}

test("characters reference real cultures, stories, characters and drawings", () => {
  for (const c of characters) {
    assert.ok(cultureIds.has(c.culture), `${c.id}: culture`);
    assert.ok(hasIllustration(c.illustration), `${c.id}: illustration ${c.illustration}`);
    for (const sid of c.storyIds) assert.ok(storyIds.has(sid), `${c.id}: story ${sid}`);
    for (const rid of c.relatedCharacterIds) assert.ok(characterIds.has(rid), `${c.id}: related ${rid}`);
    for (const r of c.relationships) {
      assert.ok(r.relation);
      if (r.characterId) assert.ok(characterIds.has(r.characterId), `${c.id}: relationship ${r.characterId}`);
      else assert.ok(r.name, `${c.id}: relationship needs a name or characterId`);
    }
  }
});

test("collections, discoveries and home categories resolve", () => {
  for (const col of collections) {
    assert.ok(col.storyIds.length >= 1);
    for (const id of col.storyIds) assert.ok(storyIds.has(id), `${col.id}: ${id}`);
    assert.ok(hasIllustration(col.illustration), `${col.id}: ${col.illustration}`);
  }
  for (const d of discoveries) {
    assert.ok(storyIds.has(d.storyId), d.id);
    assert.ok(hasIllustration(d.illustration), d.illustration);
  }
  for (const c of cultures) assert.ok(hasIllustration(c.emblem), `culture emblem ${c.emblem}`);
  for (const h of homeCategories) assert.ok(hasIllustration(h.emblem), `home emblem ${h.emblem}`);
});

test("stories demonstrate varied formats", () => {
  const used = new Set(stories.flatMap((s) => s.chapters.flatMap((c) => c.blocks.map((b) => b.type))));
  for (const t of ["narrative", "illustration", "comic", "character_card", "timeline", "quote", "fact", "callout", "related_story"]) {
    assert.ok(used.has(t), `no story uses ${t}`);
  }
});
