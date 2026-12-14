# Writing a Little Lore story

Stories are plain JavaScript objects in `src/content/stories/`. Add the object to `src/content/stories/index.js` and it appears everywhere: home, explore, search, sitemap, API and, after `npm run db:seed`, the database.

Run `npm test` after every change. It checks that every character, story, illustration and block type you reference exists.

## Story fields

| Field | Notes |
| --- | --- |
| `id`, `slug` | `slug` becomes the URL: `/stories/<slug>` |
| `title`, `subtitle`, `hook`, `introduction` | `hook` is the 1–2 sentence teaser used on cards |
| `culture` | an id from `src/content/cultures.js` |
| `category` | the primary topic (`mythology`, `folklore`, `epics`, `history`, `symbols`, `expressions`, ...) |
| `topics`, `tags` | used by filters and search |
| `readingTime` | minutes (aim for 2–7) |
| `cover` | `{ illustration, accent, motif }`. motif: `rays`, `waves`, `dots`, `hatch`, `flames`, `web` |
| `defaultMode` | `"scroll"` or `"chapters"` (one chapter at a time, swipeable) |
| `characters`, `relatedStories` | ids |
| `chapters` | `[{ id, title, kicker, blocks: [...] }]` |
| `summary` | `{ discovered: [...], takeaway }`, shown at the end |
| `sources` | `[{ title, author, type, note, url }]`. type: `primary`, `translation`, `secondary`, `retelling` |
| `editorial` | `{ status: "pending_review" or "reviewed", note }` |
| `publicationStatus` | only `"published"` stories are shown |

## Blocks

| `type` | Fields |
| --- | --- |
| `narrative` | `content` (paragraphs separated by a blank line), `dropCap?`, `heading?` |
| `illustration` | `illustration`, `alt` (required), `caption`, `accent`, `layout: "wide" or "inset"` |
| `comic` | `title?`, `panels: [{ illustration, caption, speech? }]` (2–6 panels) |
| `character_card` | `characterId`, `note?`. Readers tap it to expand. |
| `timeline` | `heading`, `items: [{ label, title, text }]` |
| `quote` | `text`, `attribution`, `kind: "translation", "paraphrase" or "retelling"`, `note?` |
| `fact` | `heading`, `content` |
| `callout` | `variant: "versions", "context" or "highlight"`, `heading`, `content` |
| `divider` | none |
| `related_story` | `storyId`, `note?` |

Inline markup inside `narrative`, `fact` and `callout`:

- `[[term|note]]` creates a tappable annotation.
- `*text*` adds emphasis (titles of works, non-English words).

### Adding a new block type

1. Create a component that takes `{ block, context }` in `src/components/story/blocks/`.
2. Register it in `blockComponents` in `BlockRenderer.jsx`.
3. Add the type to `BLOCK_TYPES` in `tests/content.test.mjs`.

No database migration is needed, because chapters are stored as JSON.

## Illustrations

Use a key from the illustration library (see `/styleguide`). New drawings go in `src/components/illustrations/objects.jsx` (200×200 grid, ink strokes inherited, palette fills). A new character can usually be a portrait recipe in `portrait.jsx`: choose hair, headgear, beard and attributes.

## Editorial rules

1. Say what kind of story it is. Never present religious belief as historical fact.
2. When sources disagree, add a `callout` with `variant: "versions"`.
3. Never invent citations. Leave `url` empty until a link has been checked; the tests enforce this for unreviewed stories.
4. Name the specific people and region ("Akan, Ghana"), not just a continent.
5. For living, sacred or Indigenous traditions, seek community sources and review before publishing.

## Scene script (protagonist and chapter beats)

Every story needs an entry in `src/content/scenes.js` with one beat per chapter, in order. The tests fail if the counts differ.

```js
"story-slug": {
  protagonist: { name: "Karna", illustration: "karna-portrait", accent: "gold" },
  voice: "character", // or "narrator" for figures sacred in a living tradition
  chapters: [{ scene: "dawn", pose: "rise", mood: "glow", line: "One short sentence." }],
}
```

- `line` is a retold aside in the protagonist's voice, under 110 characters. It must not add facts that the chapter and its sources don't support.
- Use `voice: "narrator"` for deities and figures worshipped today. They appear in the scene, but the line is plain narration.
