// Shared shaping helpers so both data sources return identical objects.

export function toStoryCard(story) {
  if (!story) return null;
  return {
    id: story.id,
    slug: story.slug,
    title: story.title,
    subtitle: story.subtitle,
    hook: story.hook,
    culture: story.culture,
    category: story.category,
    topics: story.topics ?? [],
    tags: story.tags ?? [],
    readingTime: story.readingTime,
    cover: story.cover,
    featured: Boolean(story.featured),
    publishedAt: story.publishedAt ?? null,
    chapterCount: story.chapters?.length ?? story.chapterCount ?? 0,
    characters: story.characters ?? [],
  };
}

export function toCharacterCard(c) {
  if (!c) return null;
  return {
    id: c.id,
    name: c.name,
    culture: c.culture,
    role: c.role,
    epithet: c.epithet,
    illustration: c.illustration,
    accent: c.accent,
    kind: c.kind ?? "figure",
  };
}

export function isPublished(story) {
  return story?.publicationStatus === "published";
}
