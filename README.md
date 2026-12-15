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
| `npm run plates` | Generate missing gallery plates with the Higgsfield API (see below) |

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

The look is a museum gallery and illuminated manuscript: vellum pages, framed plates with a gold-leaf fillet, arched portrait niches, catalogue placards, a carved frieze of cultures and illuminated drop caps.

The tokens live in `src/app/globals.css` (`@theme`): vellum `#F1EADB`, iron-gall ink `#1D1915`, sepia `#6A5A46`, rubric oxblood `#7E2A30`, gold leaf `#C8A45A`, lapis `#2B467A`, verdigris `#B7C6B0`. The fonts are Cormorant Garamond (display), EB Garamond (reading), Cinzel (museum labels) and IM Fell English (marginal glosses).

Reusable classes: `.frame` (ink rule with gold fillet), `.niche` (arched portrait frame), `.mount` (photo corners), `.placard` (catalogue label), `.label`, `.dropcap`, `.hatch`.

## Gallery plates (Higgsfield)

Story covers and character portraits can show painted "plates" generated with the Higgsfield API (Recraft V4.1). Each culture's plates use its own art tradition: Pahari miniature for India, red-figure vase painting for Greece, ukiyo-e for Japan, Icelandic manuscript illumination for the Norse stories, tomb painting for Egypt, silk painting for China and a natural-history engraving for Anansi.

- Prompts: `scripts/plates.config.mjs`. Generator: `scripts/generate-plates.mjs`. Generated files go to `public/plates/` and are recorded in `src/content/plates.js`.
- Run `HIGGSFIELD_KEY="<key id>:<key secret>" npm run plates -- --estimate` to price the missing plates, then without `--estimate` to generate them. `--only=karna-portrait,jar` and `--force` redo specific plates.
- Plates are generated once and committed; nothing is generated at runtime. Anything without a plate keeps its hand-drawn SVG, so the site never shows a broken image.
- Plates are AI-generated illustrations, not historical artefacts. Review each one for accuracy and respect before committing it.

The SVG drawings remain for comics, icons and fallbacks. See `/styleguide`.

## Living scenes and motion

Each story's protagonist lives inside it while you read. Animations use Framer Motion (the `motion` package).

- **Chapter stages:** every chapter opens on a full-width stage as red curtains part with a flash of gold light. The scene is animated: dawn, river, storm, arrows, arena, cave, sea, fire, night, web or stone. The protagonist enters in a pose that fits the moment (rise, drift, stand, recoil, bow, turn, hide or watch), with a halo, a dust burst where they land, and a camera shake on impacts. Scroll parallax separates the scene, a large carved Roman numeral and the character, and their line appears word by word. Everything is code-drawn SVG in the gallery palette (`src/components/story/scenes/`); no images are generated or downloaded.
- **Companion:** on wide screens the protagonist follows the text in the margin along a gold thread of chapters, steps aside while a chapter's stage fills the screen, and flips like a coin when the chapter changes. They react to each chapter with a mood (calm, glow, tense, sorrow, wonder or sly) and say one short line. On phones the avatar sits in the reading bar and the line appears in the tableau.
- **Script:** `src/content/scenes.js` gives each story's protagonist and one beat per chapter (scene, pose, mood, line). Lines are labelled "retold" and must agree with the chapter and its sources. Figures sacred in living traditions (such as Amaterasu) appear but are not given words; the tests enforce this.
- **Elsewhere:** chapter titles sharpen into place word by word. On the home page the headline arrives word by word, "stories." catches the light like gold leaf, the hung plates tilt in depth toward the pointer with gold dust drifting past, and sections and story illustrations rise into view. Pages ease in. Readers whose system asks for reduced motion get fades only (`MotionConfig reducedMotion="user"`; parallax and the shake are switched off too). Story paragraphs are never hidden behind an animation.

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
