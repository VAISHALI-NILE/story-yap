// Database content source (PostgreSQL via Prisma). Maps rows back into the
// same shape as the static content so the UI never knows the difference.
import { getPrisma } from "../db.js";

const STATUS_FROM_DB = {
  DRAFT: "draft",
  IN_REVIEW: "in_review",
  PUBLISHED: "published",
  ARCHIVED: "archived",
};

const storyInclude = {
  sources: { orderBy: { position: "asc" } },
  characters: { orderBy: { position: "asc" } },
  relatedFrom: { orderBy: { position: "asc" } },
};

function mapStory(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    hook: row.hook,
    introduction: row.introduction,
    culture: row.cultureId,
    category: row.category,
    topics: row.topics,
    tags: row.tags,
    readingTime: row.readingTime,
    featured: row.featured,
    cover: row.cover,
    defaultMode: row.defaultMode,
    chapters: row.chapters,
    summary: row.summary,
    editorial: row.editorial,
    characters: row.characters.map((c) => c.characterId),
    relatedStories: row.relatedFrom.map((r) => r.toId),
    sources: row.sources.map(({ title, author, type, note, url }) => ({ title, author, type, note, url })),
    publicationStatus: STATUS_FROM_DB[row.publicationStatus],
    publishedAt: row.publishedAt ? row.publishedAt.toISOString().slice(0, 10) : null,
  };
}

function mapCharacter(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    altNames: row.altNames,
    culture: row.cultureId,
    source: row.sourceText,
    role: row.role,
    epithet: row.epithet,
    intro: row.intro,
    attributes: row.attributes,
    relationships: row.relationships,
    storyIds: row.stories.map((s) => s.storyId),
    relatedCharacterIds: row.relatedCharacterIds,
    illustration: row.illustration,
    accent: row.accent,
    living: row.living,
    kind: row.kind ?? undefined,
  };
}

function mapCollection(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    illustration: row.illustration,
    accent: row.accent,
    note: row.note,
    storyIds: row.stories.map((s) => s.storyId),
  };
}

export const databaseSource = {
  name: "database",
  async listStories() {
    const rows = await getPrisma().story.findMany({ include: storyInclude, orderBy: { sortOrder: "asc" } });
    return rows.map(mapStory);
  },
  async findStory(slugOrId) {
    const row = await getPrisma().story.findFirst({
      where: { OR: [{ slug: slugOrId }, { id: slugOrId }] },
      include: storyInclude,
    });
    return mapStory(row);
  },
  async listCharacters() {
    const rows = await getPrisma().character.findMany({
      include: { stories: { select: { storyId: true } } },
      orderBy: { sortOrder: "asc" },
    });
    return rows.map(mapCharacter);
  },
  async findCharacter(id) {
    const row = await getPrisma().character.findUnique({
      where: { id },
      include: { stories: { select: { storyId: true } } },
    });
    return mapCharacter(row);
  },
  async listCollections() {
    const rows = await getPrisma().collection.findMany({
      include: { stories: { orderBy: { position: "asc" } } },
      orderBy: { sortOrder: "asc" },
    });
    return rows.map(mapCollection);
  },
  async findCollection(slugOrId) {
    const row = await getPrisma().collection.findFirst({
      where: { OR: [{ slug: slugOrId }, { id: slugOrId }] },
      include: { stories: { orderBy: { position: "asc" } } },
    });
    return mapCollection(row);
  },
  async listCultures() {
    const rows = await getPrisma().culture.findMany({ orderBy: { sortOrder: "asc" } });
    return rows.map(({ sortOrder, ...c }) => c);
  },
  async listTopics() {
    const rows = await getPrisma().topic.findMany({ orderBy: { sortOrder: "asc" } });
    return rows.map(({ sortOrder, ...t }) => t);
  },
  async listDiscoveries() {
    const rows = await getPrisma().discovery.findMany({ orderBy: { sortOrder: "asc" } });
    return rows.map(({ sortOrder, ...d }) => d);
  },
};
