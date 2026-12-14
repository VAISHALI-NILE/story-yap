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
    <p className="label flex flex-wrap items-center gap-x-2 gap-y-1 text-brown">
      <span>{cultureName ?? story.culture}</span>
      <span aria-hidden="true">✶</span>
      <span>{topicNames[story.category] ?? story.category}</span>
      <span aria-hidden="true">✶</span>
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
 *  - "standard": portrait card with a slight tilt
 *  - "row": horizontal list item (archives, collections)
 *  - "mini": tiny related link
 */
export default function StoryCard({ story, cultureName, variant = "standard", tilt = 0, index, className = "" }) {
  const href = `/stories/${story.slug}`;

  if (variant === "row") {
    return (
      <article className={`group relative flex gap-4 sm:gap-6 ${className}`}>
        <StoryCover cover={story.cover} className="h-28 w-24 shrink-0 sm:h-36 sm:w-32 transition-transform group-hover:-rotate-2" />
        <div className="min-w-0 flex-1 py-1">
          {index != null && <span className="font-display text-sm italic text-terracotta">Chapter {index}</span>}
          <h3 className="font-display text-xl font-semibold leading-tight sm:text-2xl">
            <Link href={href} className="after:absolute after:inset-0 group-hover:text-terracotta">
              {story.title}
            </Link>
          </h3>
          <p className="mt-1 line-clamp-2 text-brown">{story.hook}</p>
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
        <StoryCover cover={story.cover} className="h-16 w-16 shrink-0" />
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold leading-tight">
            <Link href={href} className="after:absolute after:inset-0 group-hover:text-terracotta">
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
      className={`group relative flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 ${className}`}
      style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined }}
    >
      <div className="relative">
        <StoryCover
          cover={story.cover}
          shape={tilt > 0 ? "alt" : "soft"}
          className={`${feature ? "aspect-[4/3.4]" : "aspect-[4/4.4]"} w-full shadow-ink transition-shadow group-hover:shadow-ink-lg`}
        />
        {story.featured && feature && (
          <span className="absolute -right-2 -top-3 rotate-6 rounded-full border-2 border-ink bg-paper px-3 py-1 font-hand text-lg text-terracotta">
            editor&apos;s pick!
          </span>
        )}
      </div>
      <div className="mt-4 px-1">
        <Meta story={story} cultureName={cultureName} />
        <h3 className={`mt-2 font-display font-semibold leading-[1.05] ${feature ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
          <Link href={href} className="after:absolute after:inset-0 decoration-terracotta decoration-wavy underline-offset-4 group-hover:underline">
            {story.title}
          </Link>
        </h3>
        <p className={`mt-2 text-brown ${feature ? "text-lg" : "line-clamp-3"}`}>{story.hook}</p>
      </div>
    </article>
  );
}
