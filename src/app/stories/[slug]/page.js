import { notFound } from "next/navigation";
import StoryReader from "@/components/story/StoryReader";
import StoryIntro from "@/components/story/StoryIntro";
import StoryEnd from "@/components/story/StoryEnd";
import {
  getStory,
  getStoryCards,
  getCulture,
  getCultureNames,
  getCharacterMap,
  getCharacterCards,
  getRelatedStories,
  getCollectionsForStory,
} from "@/lib/data";
import { storyKinds } from "@/content/cultures";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  return (await getStoryCards()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) return { title: "Story not found" };
  const culture = await getCulture(story.culture);
  const description = `${story.hook} A ${story.readingTime}-minute illustrated story from ${culture?.label ?? "world mythology"}.`;
  return {
    title: story.title,
    description,
    keywords: story.tags,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: {
      type: "article",
      title: story.title,
      description,
      url: `/stories/${story.slug}`,
      publishedTime: story.publishedAt,
      tags: story.tags,
    },
    twitter: { card: "summary_large_image", title: story.title, description },
  };
}

function collectCharacterIds(story) {
  const ids = new Set(story.characters ?? []);
  for (const ch of story.chapters) for (const b of ch.blocks) if (b.type === "character_card") ids.add(b.characterId);
  return [...ids];
}

export default async function StoryPage({ params }) {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) notFound();

  const [culture, cultureNames, characterMap, keyCharacters, related, collections, allCards] = await Promise.all([
    getCulture(story.culture),
    getCultureNames(),
    getCharacterMap(collectCharacterIds(story)),
    getCharacterCards(story.characters),
    getRelatedStories(story, 3),
    getCollectionsForStory(story.id),
    getStoryCards(),
  ]);

  // Only the story cards that related_story blocks actually reference.
  const relatedIds = new Set(story.chapters.flatMap((c) => c.blocks.filter((b) => b.type === "related_story").map((b) => b.storyId)));
  const context = {
    characters: characterMap,
    stories: Object.fromEntries(allCards.filter((c) => relatedIds.has(c.id)).map((c) => [c.id, c])),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.hook,
    datePublished: story.publishedAt,
    inLanguage: "en",
    keywords: story.tags?.join(", "),
    about: culture?.label,
    url: `${site.url}/stories/${story.slug}`,
    publisher: { "@type": "Organization", name: site.name },
    citation: story.sources?.map((s) => ({ "@type": "CreativeWork", name: s.title, author: s.author })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <StoryReader
        story={{ id: story.id, slug: story.slug, title: story.title, chapters: story.chapters, defaultMode: story.defaultMode }}
        context={context}
        intro={<StoryIntro story={story} culture={culture} kindText={storyKinds[story.category] ?? storyKinds.mythology} />}
        ending={
          <StoryEnd
            story={story}
            characters={keyCharacters}
            related={related}
            collections={collections}
            cultureNames={cultureNames}
          />
        }
      />
    </>
  );
}

