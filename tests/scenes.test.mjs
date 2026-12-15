import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sceneScripts } from "../src/content/scenes.js";
import { stories } from "../src/content/index.js";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
const backdrop = read("../src/components/story/scenes/SceneBackdrop.jsx");
const protagonist = read("../src/components/story/scenes/Protagonist.jsx");
const drawings = read("../src/components/illustrations/objects.jsx") + read("../src/components/illustrations/portrait.jsx");

const keysOf = (src, name) => {
  const block = src.slice(src.indexOf(`export const ${name} = {`) !== -1 ? src.indexOf(`export const ${name} = {`) : src.indexOf(`const ${name} = {`));
  return new Set([...block.matchAll(/^\s{0,2}([a-z]+):/gm)].map((m) => m[1]));
};
const sceneNames = new Set(backdrop.match(/const scenes = \{([^}]+)\}/)[1].split(",").map((p) => p.split(":")[0].trim()));
const poses = keysOf(protagonist, "poses");
const moods = keysOf(protagonist, "moods");

test("every story has a scene script with one beat per chapter", () => {
  for (const s of stories) {
    const script = sceneScripts[s.slug];
    assert.ok(script, `${s.slug} has no scene script`);
    assert.equal(script.chapters.length, s.chapters.length, `${s.slug}: beats and chapters differ`);
  }
  for (const slug of Object.keys(sceneScripts)) assert.ok(stories.some((s) => s.slug === slug), `script for unknown story ${slug}`);
});

test("beats use known scenes, poses and moods, with short lines", () => {
  for (const [slug, script] of Object.entries(sceneScripts)) {
    script.chapters.forEach((b, i) => {
      assert.ok(sceneNames.has(b.scene), `${slug} ch${i + 1}: unknown scene ${b.scene}`);
      assert.ok(poses.has(b.pose), `${slug} ch${i + 1}: unknown pose ${b.pose}`);
      assert.ok(moods.has(b.mood), `${slug} ch${i + 1}: unknown mood ${b.mood}`);
      assert.ok(!b.line || b.line.length <= 110, `${slug} ch${i + 1}: line too long`);
    });
  }
});

// Figures worshipped in living religious practice: shown, never given words.
const sacred = new Set(["amaterasu-portrait", "krishna-portrait", "sun"]);

test("protagonists are drawable, and sacred figures of living traditions do not speak", () => {
  for (const [slug, script] of Object.entries(sceneScripts)) {
    const key = script.protagonist.illustration;
    assert.ok(drawings.includes(`"${key}"`) || drawings.includes(`  ${key}:`), `${slug}: no drawing for ${key}`);
    if (sacred.has(key)) assert.equal(script.voice, "narrator", `${slug}: ${script.protagonist.name} must not be given lines`);
  }
});
