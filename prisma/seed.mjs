// Seeds PostgreSQL from the static content in src/content.
// Usage: DATABASE_URL=... npm run db:push && npm run db:seed
// Idempotent: content tables are cleared and re-inserted; guest library
// tables are left untouched.
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { stories, characters, collections, cultures, topics, discoveries } from "../src/content/index.js";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. See .env.example.");
  process.exit(1);
}

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const STATUS = { draft: "DRAFT", in_review: "IN_REVIEW", published: "PUBLISHED", archived: "ARCHIVED" };

async function main() {
  await prisma.$transaction([
    prisma.collectionStory.deleteMany(),
    prisma.storyRelation.deleteMany(),
    prisma.storyCharacter.deleteMany(),
    prisma.source.deleteMany(),
    prisma.collection.deleteMany(),
    prisma.discovery.deleteMany(),
    prisma.story.deleteMany(),
    prisma.character.deleteMany(),
    prisma.topic.deleteMany(),
    prisma.culture.deleteMany(),
  ]);

  await prisma.culture.createMany({ data: cultures.map((c, i) => ({ ...c, sortOrder: i })) });
  await prisma.topic.createMany({ data: topics.map((t, i) => ({ ...t, sortOrder: i })) });

  await prisma.character.createMany({
    data: characters.map((c, i) => ({
      id: c.id,
      name: c.name,
      altNames: c.altNames ?? [],
      cultureId: c.culture,
      sourceText: c.source ?? null,
      role: c.role,
      epithet: c.epithet,
      intro: c.intro,
      attributes: c.attributes ?? [],
      relationships: c.relationships ?? [],
      relatedCharacterIds: c.relatedCharacterIds ?? [],
      illustration: c.illustration,
      accent: c.accent,
      living: Boolean(c.living),
      kind: c.kind ?? null,
      sortOrder: i,
    })),
  });

  for (const [i, s] of stories.entries()) {
    await prisma.story.create({
      data: {
        id: s.id,
        slug: s.slug,
        title: s.title,
        subtitle: s.subtitle,
        hook: s.hook,
        introduction: s.introduction,
        cultureId: s.culture,
        category: s.category,
        topics: s.topics ?? [],
        tags: s.tags ?? [],
        readingTime: s.readingTime,
        featured: Boolean(s.featured),
        cover: s.cover,
        defaultMode: s.defaultMode ?? "scroll",
        chapters: s.chapters,
        summary: s.summary ?? undefined,
        editorial: s.editorial ?? undefined,
        publicationStatus: STATUS[s.publicationStatus] ?? "DRAFT",
        publishedAt: s.publishedAt ? new Date(s.publishedAt) : null,
        sortOrder: i,
        sources: { create: (s.sources ?? []).map((src, p) => ({ ...src, url: src.url ?? null, position: p })) },
        characters: { create: (s.characters ?? []).map((characterId, p) => ({ characterId, position: p })) },
      },
    });
  }

  await prisma.storyRelation.createMany({
    data: stories.flatMap((s) => (s.relatedStories ?? []).map((toId, p) => ({ fromId: s.id, toId, position: p }))),
  });

  for (const [i, c] of collections.entries()) {
    await prisma.collection.create({
      data: {
        id: c.id,
        slug: c.slug,
        title: c.title,
        description: c.description,
        illustration: c.illustration,
        accent: c.accent,
        note: c.note ?? null,
        sortOrder: i,
        stories: { create: c.storyIds.map((storyId, p) => ({ storyId, position: p })) },
      },
    });
  }

  await prisma.discovery.createMany({ data: discoveries.map((d, i) => ({ ...d, sortOrder: i })) });

  console.log(`Seeded ${cultures.length} cultures, ${characters.length} characters, ${stories.length} stories, ${collections.length} collections.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
