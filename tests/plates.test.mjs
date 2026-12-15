import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { plates as manifest } from "../src/content/plates.js";
import { plates as config, traditions, promptFor } from "../scripts/plates.config.mjs";
import { characters, stories } from "../src/content/index.js";

const drawingSource =
  readFileSync(new URL("../src/components/illustrations/objects.jsx", import.meta.url), "utf8") +
  readFileSync(new URL("../src/components/illustrations/portrait.jsx", import.meta.url), "utf8");

test("every plate prompt has a drawing to fall back on", () => {
  for (const key of Object.keys(config)) {
    assert.ok(drawingSource.includes(`"${key}"`) || drawingSource.includes(`  ${key}:`), `no SVG drawing for plate ${key}`);
  }
});

test("every plate prompt names a known tradition and bans text in the image", () => {
  for (const [key, p] of Object.entries(config)) {
    assert.ok(traditions[p.culture], `${key}: unknown tradition ${p.culture}`);
    assert.match(promptFor(key), /no text/);
  }
});

test("every story cover and character portrait has a plate prompt", () => {
  const needed = new Set([...stories.map((s) => s.cover.illustration), ...characters.map((c) => c.illustration)]);
  for (const key of needed) assert.ok(config[key], `missing plate prompt for ${key}`);
});

test("generated plates are recorded with an existing file and a model credit", () => {
  for (const [key, plate] of Object.entries(manifest)) {
    assert.ok(config[key], `manifest has unknown plate ${key}`);
    assert.ok(existsSync(new URL(`../public${plate.src}`, import.meta.url)), `missing file for ${key}`);
    assert.ok(plate.model, `${key} lacks a model credit`);
  }
});
