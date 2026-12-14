import { getStoryCards, getCharacters, getCollections } from "@/lib/data";
import { site } from "@/lib/site";

export default async function sitemap() {
  const [stories, characters, collections] = await Promise.all([getStoryCards(), getCharacters(), getCollections()]);
  const page = (path, priority = 0.5, lastModified) => ({ url: `${site.url}${path}`, lastModified: lastModified ? new Date(lastModified) : undefined, priority });
  return [
    page("/", 1),
    page("/explore", 0.9),
    page("/collections", 0.7),
    page("/characters", 0.7),
    page("/about", 0.3),
    page("/sources", 0.4),
    page("/privacy", 0.1),
    page("/contact", 0.2),
    ...stories.map((s) => page(`/stories/${s.slug}`, 0.8, s.publishedAt)),
    ...characters.map((c) => page(`/characters/${c.id}`, 0.6)),
    ...collections.map((c) => page(`/collections/${c.slug}`, 0.6)),
  ];
}
