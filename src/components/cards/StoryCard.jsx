import Link from "next/link";
import { Clock } from "lucide-react";
import StoryCover from "../illustrations/StoryCover";
import { Label } from "../ui/Label";

const topicNames = {
  mythology: "Mythology",
  folklore: "Folklore",
  epics: "Epic",
  history: "History & legend",
  symbols: "Symbol",
  expressions: "Expression",
  traditions: "Tradition",
  mysteries: "Mystery",
};

export function Meta({ story, cultureName }) {
  return (
    <p className="label flex flex-wrap items-center gap-x-2 gap-y-1 text-sepia">
      <span>{cultureName ?? story.culture}</span>
      <span aria-hidden="true" className="text-gold">◆</span>
      <span>{topicNames[story.category] ?? story.category}</span>
      <span aria-hidden="true" className="text-gold">◆</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3 w-3" aria-hidden="true" />
        {story.readingTime} min<span className="sr-only"> read</span>
      </span>
    </p>
  );
}

/**
 * StoryCard variants:
 *  - "feature": large, cover on top, used once per section
 *  - "standard": portrait plate with its label beneath
 *  - "row": horizontal list item (archives, collections)
 *  - "mini": tiny related link
 */
export default function StoryCard({ story, cultureName, variant = "standard", index, className = "" }) {
  const href = `/stories/${story.slug}`;

  if (variant === "row") {
    return (
      <article className={`group relative flex gap-4 sm:gap-6 ${className}`}>
        <StoryCover cover={story.cover} className="h-28 w-24 shrink-0 sm:h-36 sm:w-32" sizes="128px" />
        <div className="min-w-0 flex-1 py-1">
          {index != null && <span className="font-display text-sm italic text-oxblood">Chapter {index}</span>}
          <h3 className="font-display text-xl font-semibold leading-tight sm:text-2xl">
            <Link href={href} className="after:absolute after:inset-0 group-hover:text-oxblood">
              {story.title}
            </Link>
          </h3>
          <p className="mt-1 line-clamp-2 text-sepia">{story.hook}</p>
          <div className="mt-2">
            <Meta story={story} cultureName={cultureName} />
          </div>
        </div>
      </article>
    );
  }

  if (variant === "mini") {
    return (
      <article className={`group relative flex items-center gap-3 ${className}`}>
        <StoryCover cover={story.cover} className="h-16 w-16 shrink-0" sizes="64px" />
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold leading-tight">
            <Link href={href} className="after:absolute after:inset-0 group-hover:text-oxblood">
              {story.title}
            </Link>
          </h3>
          <Label>{story.readingTime} min read</Label>
        </div>
      </article>
    );
  }

  const feature = variant === "feature";
  return (
    <article
      className={`group relative flex flex-col ${className}`}
    >
      <div className="relative">
        <StoryCover
          cover={story.cover}
          sizes={feature ? "(min-width: 1024px) 40rem, 92vw" : "(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 92vw"}
          className={`${feature ? "aspect-[4/3.4]" : "aspect-[4/4.6]"} w-full shadow-mount transition-shadow duration-300 group-hover:shadow-mount-lg`}
        />
        {story.featured && feature && (
          <span className="label absolute -top-3 right-4 z-10 border border-ink bg-oxblood px-3 py-1 text-paper-light">
            Curator&apos;s pick
          </span>
        )}
      </div>
      <div className="mt-4 px-1">
        <Meta story={story} cultureName={cultureName} />
        <h3 className={`mt-2 font-display font-semibold leading-[1.05] ${feature ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
          <Link href={href} className="after:absolute after:inset-0 decoration-gold decoration-2 underline-offset-4 group-hover:underline">
            {story.title}
          </Link>
        </h3>
        <p className={`mt-2 text-sepia ${feature ? "text-lg" : "line-clamp-3"}`}>{story.hook}</p>
      </div>
    </article>
  );
}
