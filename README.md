# Little Lore

*Big stories. Little chapters.*

An illustrated storytelling site for mythology, folklore, history and the stories behind famous expressions. Readers spend 3–7 minutes with a story told through narrative, comic panels, character cards, timelines and "versions differ" notes, with every source listed.

Built with **Next.js 16 (App Router) · React 19 · JavaScript only · Tailwind CSS 4 · Prisma 7 · PostgreSQL**.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. No database is needed: by default, content is read from the JavaScript files in `src/content`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint (Next.js core-web-vitals rules) |
| `npm test` | Content integrity + search tests (Node's built-in test runner) |
| `npm run db:push` | Create/update the PostgreSQL schema |
| `npm run db:seed` | Load `src/content` into the database |

## Database (optional)

The data layer (`src/lib/data`) has two interchangeable sources:

- **`static`** (default): reads `src/content`. Good for local work and for static hosting.
- **`database`**: reads PostgreSQL through Prisma.

To use PostgreSQL:

```bash
cp .env.example .env    # then set DATABASE_URL
npm run db:push
npm run db:seed
CONTENT_SOURCE=database npm run dev
```

When `DATABASE_URL` is set, `/api/library` also stores each guest's library (saved stories, bookmarked characters, reading progress) against the random guest id their browser generates. Without a database the endpoint answers `503`, and the library lives only in the browser's local storage. `/api/health` reports which source is active and whether the database is reachable.

## Project structure

```
prisma/              schema.prisma, seed.mjs
src/app/             pages, metadata, sitemap.js, robots.js, api/ route handlers
src/components/
  illustrations/     ink drawing library (objects, composable portraits, covers, SVG defs)
  story/             StoryReader, StoryIntro, StoryEnd, blocks/ (block renderer + 10 block types)
  cards/ home/ explore/ characters/ library/ layout/ ui/ doodles/
src/content/         stories/, characters, collections, cultures & topics, discoveries
src/lib/             data repository, search, library store, annotations, site config
tests/               node:test suites
docs/                PLAN.md (architecture), CONTENT_GUIDE.md (writing stories)
```

## Pages

`/` home · `/explore` archive with search, filters, sort and two views · `/stories/[slug]` reader · `/characters` and `/characters/[id]` · `/collections` and `/collections/[slug]` · `/library` · `/about`, `/sources`, `/privacy`, `/contact` · `/random` (find me a story) · `/styleguide` (design system and every drawing; not indexed).

## API

| Route | Description |
| --- | --- |
| `GET /api/stories?culture=&topic=&q=&sort=&length=` | Story cards, filtered |
| `GET /api/stories/:slug` | Full story with chapters, plus related stories |
| `GET /api/characters[?culture=]`, `GET /api/characters/:id` | Characters |
| `GET /api/collections`, `GET /api/collections/:slug` | Collections with stories and total minutes |
| `GET /api/search?q=` | Stories, characters and collections |
| `GET /api/search-index` | Compact index for the search dialog |
| `GET/PUT /api/library` (header `x-guest-id`) | Guest library sync (database required) |
| `GET /api/health` | Content source and database status |

## Design system

The tokens live in `src/app/globals.css` (`@theme`): warm paper `#F4EFE4`, sage `#C5CE99`, mustard `#E8B94F`, terracotta `#A94E43`, dark ink `#25231F`, muted brown `#786D60`, and dusk `#9DB3BF` as a culture accent. The fonts are Fraunces (display), Newsreader (reading), Caveat (annotations) and DM Mono (labels).

All illustrations are hand-authored inline SVG ink drawings. A shared turbulence filter makes the lines wobble, and hatch patterns add pencil shading. Characters share one composable portrait, so the cast looks drawn by one hand. Unknown illustration names fall back to a consistent placeholder frame. Nothing is fetched from external image hosts, and no images are generated at runtime. See `/styleguide`.

## Content and accuracy

- Every story is labelled with what kind of material it is (mythology, folklore, epic, history and legend, expression, symbol). Living traditions are flagged.
- Sources name real texts and translations. **Reference URLs are left empty until an editor verifies them**, and the tests fail if an unreviewed story carries a link.
- All pilot stories are marked *awaiting expert review*, and the reader shows this.
- Quotes are labelled as translation, paraphrase or retelling.

To write or add stories, see [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).

## Not yet included

- User accounts. The library is designed so a signed-in store can replace the guest store.
- Final commissioned artwork. The SVG library is an art-directed stand-in that can be swapped drawing by drawing.
- Verified reference links and specialist review of the pilot stories.
- A contact inbox. Set `NEXT_PUBLIC_CONTACT_EMAIL` once one exists.
