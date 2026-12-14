import Link from "next/link";
import { Clock, BookOpen, ArrowDown, ShieldCheck } from "lucide-react";
import StoryCover from "../illustrations/StoryCover";
import { Label, Stamp, Note } from "../ui/Label";
import { CurlyArrow, Star } from "../doodles/Doodles";

const kindColor = { mythology: "mustard", folklore: "sage", epics: "terracotta", history: "dusk", expressions: "paper", symbols: "paper" };

export default function StoryIntro({ story, culture, kindText }) {
  return (
    <header className="relative overflow-hidden px-4 pb-6 pt-10 sm:px-6 sm:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="animate-rise">
          <nav aria-label="Breadcrumb" className="label text-brown">
            <Link href="/explore" className="hover:text-terracotta">Explore</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href={`/explore?culture=${story.culture}`} className="hover:text-terracotta">{culture?.label ?? story.culture}</Link>
          </nav>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,7vw,5.2rem)] font-semibold leading-[0.95] tracking-[-0.02em]">{story.title}</h1>
          {story.subtitle && <p className="mt-3 font-display text-2xl italic text-brown sm:text-3xl">{story.subtitle}</p>}
          <p className="mt-6 max-w-xl text-xl leading-relaxed">{story.hook}</p>
          <ul className="mt-6 flex flex-wrap items-center gap-2" aria-label="Story details">
            <li><Stamp color={kindColor[story.category] ?? "paper"}>{story.category === "epics" ? "Epic" : story.category}</Stamp></li>
            <li><Stamp><Clock className="h-3 w-3" aria-hidden="true" /> {story.readingTime} min read</Stamp></li>
            <li><Stamp><BookOpen className="h-3 w-3" aria-hidden="true" /> {story.chapters.length} {story.chapters.length === 1 ? "chapter" : "chapters"}</Stamp></li>
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#chapter-1" className="inline-flex min-h-11 items-center gap-2 sketch-pill bg-ink px-6 py-3 font-mono text-[0.8rem] uppercase tracking-[0.12em] text-paper shadow-[3px_4px_0_0_#A94E43] transition hover:-translate-y-0.5">
              Start reading <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#sources" className="font-mono text-xs uppercase tracking-[0.12em] text-brown underline decoration-dotted underline-offset-4 hover:text-ink">
              Sources ({story.sources?.length ?? 0})
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <StoryCover cover={story.cover} title={story.title} priority className="aspect-[4/4.6] w-full rotate-2 shadow-ink-lg" />
          <Star className="absolute -left-4 -top-4 h-9 w-9 text-mustard" filled />
          <div className="absolute -bottom-6 -left-4 hidden items-end gap-1 text-terracotta sm:flex">
            <Note tilt={-4} className="text-xl">{culture?.name}</Note>
            <CurlyArrow className="h-7 w-12 -rotate-12" />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-[1.4fr_1fr]">
        {story.introduction && (
          <p className="prose-lore border-l-4 border-mustard pl-5 text-ink/90">{story.introduction}</p>
        )}
        <aside className="sketch-soft bg-paper-light p-4 text-[0.98rem]" aria-label="What kind of story is this?">
          <Label tone="terracotta">What kind of story is this?</Label>
          <p className="mt-1 leading-snug">{kindText}</p>
          {culture?.living && (
            <p className="mt-2 leading-snug text-brown">This tradition is practised today. These figures are sacred to many people.</p>
          )}
          {story.editorial?.status === "pending_review" && (
            <p className="mt-2 flex items-start gap-1.5 leading-snug text-brown">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              Awaiting expert review. <a href="#sources" className="underline decoration-dotted">Why?</a>
            </p>
          )}
        </aside>
      </div>
    </header>
  );
}
