# Little Lore — Product & Implementation Plan

## 1. Product understanding

Little Lore is an illustrated storytelling publication, not an encyclopedia. A reader who has
*heard of* Karna, Medusa or Ragnarök can spend 3–7 minutes and leave understanding the story,
who is in it, and why it still matters. Three things carry the product:

1. **The story reader** — chapters built from varied blocks (narrative, comic panels, timelines,
   character cards, facts, quotes, "versions differ" notes), with interactive annotations.
2. **Discovery** — cultures, topics, collections and characters all cross-link so one story leads
   to the next.
3. **Editorial trust** — every story says what kind of material it is (myth, folklore, epic,
   history, expression), names its sources, and flags anything still under editorial review.

## 2. Starting state of the repository

The repository was empty (no commits, no files). Everything is built from scratch.

## 3. Architecture

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, **JavaScript/JSX only** |
| Styling | Tailwind CSS 4 (`@theme` tokens in `src/app/globals.css`) + a small set of hand-drawn utility classes |
| Icons | lucide-react, used sparingly (UI affordances only — never as illustration) |
| Illustration | Hand-authored inline SVG ink drawings, shared SVG filters (wobble, paper grain) and hatch patterns. No external images, no runtime generation |
| Content | Structured JS content in `src/content` (stories → chapters → blocks) |
| Data access | `src/lib/data` repository with two interchangeable sources: `static` (default) and `database` (Prisma + PostgreSQL) |
| Database | PostgreSQL + Prisma 7 (`prisma-client-js`, driver adapter `@prisma/adapter-pg`) |
| API | Route handlers under `src/app/api` (stories, characters, collections, search, library, health) |
| Library | Guest library in `localStorage` (saves, bookmarks, progress, history) behind a store module; `/api/library` persists the same data per guest id when a database is configured |
| Tests | Node's built-in test runner (`npm test`) — content integrity + search/filter logic |

Pages render on the server from the repository; only interactive parts (reader, explore filters,
search dialog, library) are client components.

## 4. Folder structure

```
prisma/                 schema.prisma, seed.mjs
src/app/                routes, metadata, sitemap, robots, API route handlers
src/components/
  layout/               header, footer, search dialog
  ui/                   buttons, labels, headings, stickers
  doodles/              stars, arrows, squiggles, SVG defs (filters, hatching)
  illustrations/        emblem + portrait drawings, story covers, hero collage
  cards/                story, culture, collection, character cards
  home/                 homepage sections
  story/                reader, block renderer, blocks/, progress, chapter nav
  explore/ library/     client experiences
src/content/            cultures, topics, characters, collections, discoveries, stories/
src/lib/                data repository, search, library store, annotations, site config
tests/                  node:test suites
docs/                   this plan, content guide
```

## 5. Design direction

*Independent illustrated magazine × handmade scrapbook × vintage encyclopedia plate.*

- **Paper**: warm `#F4EFE4` with SVG grain; deeper cream for inset areas.
- **Ink**: `#25231F` lines run through a turbulence filter so every stroke wobbles slightly.
- **Accents**: sage `#C5CE99`, mustard `#E8B94F`, terracotta `#A94E43`, muted brown `#786D60`,
  plus a dusty blue used only as a culture accent.
- **Type**: Fraunces (expressive display, soft/wonky axes), Newsreader (reading serif),
  Caveat (handwritten annotations), DM Mono (uppercase editorial labels).
- **Shapes**: irregular "sketch" radii, offset ink shadows, tape strips, slight rotations,
  crosshatched shading, doodled stars/arrows/underlines.
- **Motion**: gentle lifts and wiggles on hover, honouring `prefers-reduced-motion`.

## 6. Milestones

1. Plan + scaffold (this document)
2. Design system: tokens, fonts, SVG defs, doodles, buttons, labels, cards
3. Homepage: nav, hero collage, curiosity grid, featured stories, tiny discovery, continue exploring, footer
4. Story experience: dynamic routes, block renderer, chapter nav, scroll/chapter modes, progress, annotations, end summary
5. Explore, collections, characters with cross-links; search dialog
6. Backend: Prisma models, seed, repository switch, APIs, library sync
7. Quality: build, lint, tests, responsive + accessibility checks

## 7. Prerequisites / open items

- **Reference images** mentioned in the brief were not attached; the visual system follows the
  written description of both references.
- **PostgreSQL** is optional for local development (static content source is the default).
  Set `DATABASE_URL` and `CONTENT_SOURCE=database` to use it.
- **Reference links**: sources name real texts and translations, but URLs are left empty until an
  editor verifies them — no links are invented.
- **Final artwork**: the inline SVG drawings are an art-directed placeholder system designed to be
  replaced drawing-by-drawing by commissioned illustrations.
