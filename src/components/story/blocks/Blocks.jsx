"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Lightbulb, GitBranch, Info, Highlighter, ArrowRight, Bookmark, BookmarkCheck } from "lucide-react";
import InlineText from "./InlineText";
import { paragraphs } from "@/lib/annotations";
import Illustration, { accentColors } from "../../illustrations/Illustration";
import StoryCover from "../../illustrations/StoryCover";
import { Label, Note } from "../../ui/Label";
import { Asterisk, Star, Squiggle } from "../../doodles/Doodles";
import { useLibrary, toggleBookmarkedCharacter, isBookmarked } from "@/lib/library-store";

// ------------------------------------------------------------- narrative
export function NarrativeBlock({ block }) {
  const ps = paragraphs(block.content);
  return (
    <div className="prose-lore mx-auto max-w-[38rem]">
      {block.heading && <h3 className="mb-3 font-display text-2xl font-semibold">{block.heading}</h3>}
      {ps.map((p, i) => (
        <p key={i} className={block.dropCap && i === 0 ? "dropcap" : undefined}>
          <InlineText text={p} />
        </p>
      ))}
    </div>
  );
}

// ---------------------------------------------------------- illustration
export function IllustrationBlock({ block }) {
  const wide = block.layout === "wide";
  return (
    <figure className={`mx-auto ${wide ? "max-w-3xl" : "max-w-sm"}`}>
      <div
        className={`relative overflow-hidden frame shadow-mount ${wide ? "aspect-[16/9]" : "aspect-square"}`}
        style={{ backgroundColor: accentColors[block.accent] ?? "#C8A45A" }}
      >
        <div className="absolute inset-0 dots opacity-50" aria-hidden="true" />
        <Illustration name={block.illustration} accent={block.accent === "gold" ? "oxblood" : "gold"} title={block.alt} className="relative mx-auto h-full w-full max-w-md p-4" plate sizes="(min-width: 768px) 48rem, 92vw" />
      </div>
      {block.caption && (
        <figcaption className="mt-3 flex items-start gap-2 font-gloss text-lg italic leading-snug text-sepia">
          <span aria-hidden="true" className="label pt-1 text-oxblood">Fig.</span>
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}

// ---------------------------------------------------------------- comic
export function ComicBlock({ block }) {
  const n = block.panels.length;
  const cols = n === 3 ? "sm:grid-cols-3" : n >= 5 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  const accents = ["#C8A45A", "#B7C6B0", "#C6D0E2", "#F1EADB"];
  return (
    <figure className="mx-auto max-w-4xl" aria-label={block.title ? `Comic: ${block.title}` : "Comic strip"}>
      {block.title && (
        <figcaption className="mb-4 flex items-center gap-3">
          <Label tone="oxblood">Comic</Label>
          <span className="font-display text-xl font-semibold italic">{block.title}</span>
        </figcaption>
      )}
      <ol className={`grid grid-cols-1 gap-3 border border-ink bg-ink p-3 sm:gap-3 ${cols}`} style={{ borderRadius: "14px 6px 16px 8px / 8px 16px 6px 14px" }}>
        {block.panels.map((p, i) => (
          <li key={i} className="relative flex flex-col overflow-hidden bg-paper-light" style={{ borderRadius: i % 2 ? "4px 10px 6px 8px" : "10px 4px 8px 6px" }}>
            <span className="absolute left-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full border border-ink bg-paper font-caps text-xs">{i + 1}</span>
            <div className="relative aspect-[4/3] border-b border-ink" style={{ backgroundColor: accents[i % accents.length] }}>
              <div className="absolute inset-0 hatch opacity-30" aria-hidden="true" />
              <Illustration name={p.illustration} accent={i % 2 ? "oxblood" : "gold"} className="relative mx-auto h-full w-[80%] py-2" />
              {p.speech && (
                <span className="absolute right-2 top-2 max-w-[60%] rounded-[50%_46%_52%_48%/58%_60%_40%_42%] border border-ink bg-paper-light px-3 py-1.5 text-center font-gloss text-lg leading-tight shadow-mount-sm">
                  {p.speech}
                </span>
              )}
            </div>
            <p className="flex-1 p-3 text-[1.02rem] leading-snug">{p.caption}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

// --------------------------------------------------------- character card
export function CharacterCardBlock({ block, context }) {
  const c = context.characters?.[block.characterId];
  const [open, setOpen] = useState(false);
  const lib = useLibrary();
  if (!c) return null;
  const saved = isBookmarked(lib, c.id);
  const panelId = `char-${c.id}-${block.characterId}`;
  return (
    <aside className="mx-auto max-w-2xl" aria-label={`Character: ${c.name}`}>
      <div className="relative frame bg-paper-light shadow-mount-sm">
        <span className="absolute -top-3 left-5 z-10 border border-ink bg-gold px-3 py-0.5 label text-ink">Dramatis persona</span>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center gap-4 p-4 pt-6 text-left sm:gap-5 sm:p-5 sm:pt-7"
        >
          <span
            className="niche relative h-24 w-20 shrink-0 overflow-hidden sm:h-28 sm:w-24"
            style={{ backgroundColor: accentColors[c.accent] }}
          >
            <Illustration name={c.illustration} accent={c.accent === "gold" ? "oxblood" : "gold"} className="h-full w-full pt-2" plate sizes="96px" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-2xl font-semibold leading-tight">{c.name}</span>
            <span className="mt-0.5 block text-sepia">{c.role}</span>
            {block.note && <Note className="mt-1 text-lg">{block.note}</Note>}
          </span>
          <span className="flex shrink-0 flex-col items-center gap-1 text-sepia">
            <ChevronDown className={`h-6 w-6 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
            <span className="label hidden sm:block">{open ? "Less" : "More"}</span>
          </span>
        </button>
        <div id={panelId} hidden={!open} className="border-t border-dotted border-ink/25 px-5 pb-5 pt-4">
          <p className="text-lg leading-relaxed">{c.intro}</p>
          {c.attributes?.length > 0 && (
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.attributes.map((a) => (
                <div key={a.label} className="bg-paper p-3">
                  <dt className="label text-sepia">{a.label}</dt>
                  <dd className="mt-1 leading-snug">{a.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link href={`/characters/${c.id}`} className="inline-flex items-center gap-1 font-caps text-xs uppercase tracking-[0.12em] underline decoration-solid decoration-oxblood underline-offset-4">
              Full profile <ArrowRight className="h-4 w-4" />
            </Link>
            <button type="button" onClick={() => toggleBookmarkedCharacter(c.id)} aria-pressed={saved} className="inline-flex min-h-11 items-center gap-1.5 font-caps text-xs uppercase tracking-[0.12em] text-sepia hover:text-ink">
              {saved ? <BookmarkCheck className="h-4 w-4 text-oxblood" /> : <Bookmark className="h-4 w-4" />}
              {saved ? "Bookmarked" : "Bookmark"}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

// -------------------------------------------------------------- timeline
export function TimelineBlock({ block }) {
  return (
    <section className="mx-auto max-w-3xl" aria-label={block.heading ?? "Timeline"}>
      {block.heading && (
        <div className="mb-6 flex items-center gap-3">
          <Label tone="oxblood">Timeline</Label>
          <h3 className="font-display text-2xl font-semibold italic">{block.heading}</h3>
        </div>
      )}
      <ol className="relative ml-3 space-y-7 border-l border-dotted border-ink pl-8">
        {block.items.map((item, i) => (
          <li key={i} className="relative">
            <span className={`absolute -left-[2.7rem] top-0.5 grid h-7 w-7 place-items-center rounded-full border border-ink ${i % 2 ? "bg-verdigris" : "bg-gold"}`}>
              <Star className="h-3.5 w-3.5" filled />
            </span>
            <p className="label text-oxblood">{item.label}</p>
            <h4 className="mt-0.5 font-display text-xl font-semibold">{item.title}</h4>
            <p className="mt-1 text-lg leading-snug text-ink/85">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ----------------------------------------------------------------- quote
const quoteKinds = {
  paraphrase: "Paraphrase",
  translation: "Translation",
  retelling: "Little Lore retelling",
};
export function QuoteBlock({ block }) {
  return (
    <figure className="relative mx-auto max-w-3xl px-2 py-4 text-center">
      <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-display text-[7rem] leading-none text-gold" aria-hidden="true">“</span>
      <blockquote className="relative font-display text-[clamp(1.6rem,3.6vw,2.4rem)] font-medium italic leading-[1.2]">
        {block.text}
      </blockquote>
      <figcaption className="mt-5 flex flex-col items-center gap-1">
        <Squiggle className="h-3 w-20 text-oxblood" />
        <span className="font-caps text-sm uppercase tracking-[0.14em]">— {block.attribution}</span>
        {block.kind && <span className="label text-sepia">{quoteKinds[block.kind] ?? block.kind}</span>}
        {block.note && <span className="text-sm italic text-sepia">{block.note}</span>}
      </figcaption>
    </figure>
  );
}

// ------------------------------------------------------------------ fact
export function FactBlock({ block }) {
  return (
    <aside className="relative mx-auto max-w-xl">
      <div className="relative border-y border-ink bg-paper-deep/70 px-5 py-6 sm:px-7">
        <div className="absolute inset-x-0 top-1 h-px bg-gold" aria-hidden="true" />
        <div className="flex items-center gap-2 text-oxblood">
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          <p className="label">{block.heading ?? "Did you know?"}</p>
        </div>
        <p className="mt-2 text-lg leading-snug">
          <InlineText text={block.content} />
        </p>
      </div>
    </aside>
  );
}

// --------------------------------------------------------------- callout
const calloutStyles = {
  versions: { icon: GitBranch, bg: "bg-verdigris/60", label: "Versions differ" },
  context: { icon: Info, bg: "bg-lapis-pale/40", label: "Context" },
  highlight: { icon: Highlighter, bg: "bg-paper-light", label: "Worth remembering" },
};
export function CalloutBlock({ block }) {
  const s = calloutStyles[block.variant] ?? calloutStyles.highlight;
  const Icon = s.icon;
  return (
    <aside className={`mx-auto max-w-2xl border-l-2 border-oxblood ${s.bg} p-5 sm:p-6`}>
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-oxblood" aria-hidden="true" />
        <Label tone="oxblood">{s.label}</Label>
      </div>
      {block.heading && block.heading !== s.label && <h3 className="mt-2 font-display text-xl font-semibold">{block.heading}</h3>}
      <p className="mt-2 text-lg leading-relaxed">
        <InlineText text={block.content} />
      </p>
    </aside>
  );
}

// --------------------------------------------------------------- divider
export function DividerBlock() {
  return (
    <div className="flex items-center justify-center gap-4 py-2 text-oxblood" role="separator">
      <Asterisk className="h-4 w-4" />
      <Asterisk className="h-5 w-5 text-gold" />
      <Asterisk className="h-4 w-4" />
    </div>
  );
}

// --------------------------------------------------------- related story
export function RelatedStoryBlock({ block, context }) {
  const s = context.stories?.[block.storyId];
  if (!s) return null;
  return (
    <aside className="mx-auto max-w-2xl">
      <Link href={`/stories/${s.slug}`} className="group flex items-center gap-4 frame bg-paper-light p-4 shadow-mount-sm transition hover:-translate-y-0.5 hover:shadow-mount">
        <StoryCover cover={s.cover} className="h-20 w-20 shrink-0" />
        <span className="min-w-0 flex-1">
          <span className="label text-oxblood">Related story · {s.readingTime} min</span>
          <span className="mt-0.5 block font-display text-xl font-semibold leading-tight group-hover:text-oxblood">{s.title}</span>
          {block.note && <span className="mt-0.5 block text-sepia">{block.note}</span>}
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </aside>
  );
}
