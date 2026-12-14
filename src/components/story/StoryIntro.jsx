import Link from "next/link";
import { Clock, BookOpen, ArrowDown, ShieldCheck } from "lucide-react";
import StoryCover from "../illustrations/StoryCover";
import { Label, Stamp } from "../ui/Label";

const kindColor = { mythology: "gold", folklore: "verdigris", epics: "oxblood", history: "lapis", expressions: "paper", symbols: "paper" };

export default function StoryIntro({ story, culture, kindText }) {
  return (
    <header className="relative overflow-hidden px-4 pb-6 pt-10 sm:px-6 sm:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="animate-rise">
          <nav aria-label="Breadcrumb" className="label text-sepia">
            <Link href="/explore" className="hover:text-oxblood">Explore</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href={`/explore?culture=${story.culture}`} className="hover:text-oxblood">{culture?.label ?? story.culture}</Link>
          </nav>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,7vw,5.2rem)] font-semibold leading-[0.95] tracking-[-0.02em]">{story.title}</h1>
          {story.subtitle && <p className="mt-3 font-display text-2xl italic text-sepia sm:text-3xl">{story.subtitle}</p>}
          <p className="mt-6 max-w-xl text-xl leading-relaxed">{story.hook}</p>
          <ul className="mt-6 flex flex-wrap items-center gap-2" aria-label="Story details">
            <li><Stamp color={kindColor[story.category] ?? "paper"}>{story.category === "epics" ? "Epic" : story.category}</Stamp></li>
            <li><Stamp><Clock className="h-3 w-3" aria-hidden="true" /> {story.readingTime} min read</Stamp></li>
            <li><Stamp><BookOpen className="h-3 w-3" aria-hidden="true" /> {story.chapters.length} {story.chapters.length === 1 ? "chapter" : "chapters"}</Stamp></li>
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#chapter-1" className="inline-flex min-h-11 items-center gap-2 frame-pill bg-oxblood px-6 py-3 font-caps text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-paper-light transition-colors hover:bg-ink">
              Start reading <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#sources" className="font-caps text-xs uppercase tracking-[0.12em] text-sepia underline decoration-dotted underline-offset-4 hover:text-ink">
              Sources ({story.sources?.length ?? 0})
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <StoryCover cover={story.cover} title={story.title} priority className="aspect-[4/4.6] w-full shadow-mount-lg" />
          <p className="placard absolute -bottom-5 left-4 z-10 px-3 py-1.5">
            <span className="block font-display text-base font-semibold italic leading-none">{story.title}</span>
            <span className="label mt-1 block text-[0.58rem] text-sepia">{culture?.name} · {story.readingTime} min</span>
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-[1.4fr_1fr]">
        {story.introduction && (
          <p className="prose-lore border-l-4 border-gold pl-5 text-ink/90">{story.introduction}</p>
        )}
        <aside className="frame bg-paper-light p-4 text-[0.98rem]" aria-label="What kind of story is this?">
          <Label tone="oxblood">What kind of story is this?</Label>
          <p className="mt-1 leading-snug">{kindText}</p>
          {culture?.living && (
            <p className="mt-2 leading-snug text-sepia">This tradition is practised today. These figures are sacred to many people.</p>
          )}
          {story.editorial?.status === "pending_review" && (
            <p className="mt-2 flex items-start gap-1.5 leading-snug text-sepia">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-oxblood" aria-hidden="true" />
              Awaiting expert review. <a href="#sources" className="underline decoration-dotted">Why?</a>
            </p>
          )}
        </aside>
      </div>
    </header>
  );
}
