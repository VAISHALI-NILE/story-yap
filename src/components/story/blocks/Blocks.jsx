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
        className={`relative overflow-hidden sketch shadow-ink ${wide ? "aspect-[16/9]" : "aspect-square"}`}
        style={{ backgroundColor: accentColors[block.accent] ?? "#E8B94F" }}
      >
        <div className="absolute inset-0 dots opacity-50" aria-hidden="true" />
        <Illustration name={block.illustration} accent={block.accent === "mustard" ? "terracotta" : "mustard"} title={block.alt} className="relative mx-auto h-full w-full max-w-md p-4" />
      </div>
      {block.caption && (
        <figcaption className="mt-3 flex items-start gap-2 font-hand text-xl leading-snug text-brown">
          <span aria-hidden="true" className="text-terracotta">↑</span>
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
  const accents = ["#E8B94F", "#C5CE99", "#9DB3BF", "#F4EFE4"];
  return (
    <figure className="mx-auto max-w-4xl" aria-label={block.title ? `Comic: ${block.title}` : "Comic strip"}>
      {block.title && (
        <figcaption className="mb-4 flex items-center gap-3">
          <Label tone="terracotta">Comic</Label>
          <span className="font-display text-xl font-semibold italic">{block.title}</span>
        </figcaption>
      )}
      <ol className={`grid grid-cols-1 gap-3 border-2 border-ink bg-ink p-3 sm:gap-3 ${cols}`} style={{ borderRadius: "14px 6px 16px 8px / 8px 16px 6px 14px" }}>
        {block.panels.map((p, i) => (
          <li key={i} className="relative flex flex-col overflow-hidden bg-paper-light" style={{ borderRadius: i % 2 ? "4px 10px 6px 8px" : "10px 4px 8px 6px" }}>
            <span className="absolute left-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full border-2 border-ink bg-paper font-mono text-xs">{i + 1}</span>
            <div className="relative aspect-[4/3] border-b-2 border-ink" style={{ backgroundColor: accents[i % accents.length] }}>
              <div className="absolute inset-0 hatch opacity-30" aria-hidden="true" />
              <Illustration name={p.illustration} accent={i % 2 ? "terracotta" : "mustard"} className="relative mx-auto h-full w-[80%] py-2" />
              {p.speech && (
                <span className="absolute right-2 top-2 max-w-[60%] rounded-[50%_46%_52%_48%/58%_60%_40%_42%] border-2 border-ink bg-paper-light px-3 py-1.5 text-center font-hand text-lg leading-tight shadow-ink-sm">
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
      <div className="relative sketch-alt bg-paper-light shadow-ink-sm">
        <span className="absolute -top-3 left-5 rotate-[-3deg] rounded-full border-2 border-ink bg-mustard px-3 py-0.5 label text-ink">Character card</span>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center gap-4 p-4 pt-6 text-left sm:gap-5 sm:p-5 sm:pt-7"
        >
          <span
            className="relative h-24 w-20 shrink-0 overflow-hidden border-2 border-ink sm:h-28 sm:w-24"
            style={{ backgroundColor: accentColors[c.accent], borderRadius: "50% 50% 46% 54% / 42% 44% 56% 58%" }}
          >
            <Illustration name={c.illustration} accent={c.accent === "mustard" ? "terracotta" : "mustard"} className="h-full w-full pt-2" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-2xl font-semibold leading-tight">{c.name}</span>
            <span className="mt-0.5 block text-brown">{c.role}</span>
            {block.note && <Note className="mt-1 text-lg" tilt={-1}>{block.note}</Note>}
          </span>
          <span className="flex shrink-0 flex-col items-center gap-1 text-brown">
            <ChevronDown className={`h-6 w-6 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
            <span className="label hidden sm:block">{open ? "Less" : "More"}</span>
          </span>
        </button>
        <div id={panelId} hidden={!open} className="border-t-2 border-dashed border-ink/25 px-5 pb-5 pt-4">
          <p className="text-lg leading-relaxed">{c.intro}</p>
          {c.attributes?.length > 0 && (
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.attributes.map((a) => (
                <div key={a.label} className="rounded-lg bg-paper p-3">
                  <dt className="label text-brown">{a.label}</dt>
                  <dd className="mt-1 leading-snug">{a.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link href={`/characters/${c.id}`} className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] underline decoration-wavy decoration-terracotta underline-offset-4">
              Full profile <ArrowRight className="h-4 w-4" />
            </Link>
            <button type="button" onClick={() => toggleBookmarkedCharacter(c.id)} aria-pressed={saved} className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-brown hover:text-ink">
              {saved ? <BookmarkCheck className="h-4 w-4 text-terracotta" /> : <Bookmark className="h-4 w-4" />}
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
          <Label tone="terracotta">Timeline</Label>
          <h3 className="font-display text-2xl font-semibold italic">{block.heading}</h3>
        </div>
      )}
      <ol className="relative ml-3 space-y-7 border-l-2 border-dashed border-ink pl-8">
        {block.items.map((item, i) => (
          <li key={i} className="relative">
            <span className={`absolute -left-[2.7rem] top-0.5 grid h-7 w-7 place-items-center rounded-full border-2 border-ink ${i % 2 ? "bg-sage" : "bg-mustard"}`}>
              <Star className="h-3.5 w-3.5" filled />
            </span>
            <p className="label text-terracotta">{item.label}</p>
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
      <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-display text-[7rem] leading-none text-mustard" aria-hidden="true">“</span>
      <blockquote className="relative font-display text-[clamp(1.6rem,3.6vw,2.4rem)] font-medium italic leading-[1.2]">
        {block.text}
      </blockquote>
      <figcaption className="mt-5 flex flex-col items-center gap-1">
        <Squiggle className="h-3 w-20 text-terracotta" />
        <span className="font-mono text-sm uppercase tracking-[0.14em]">— {block.attribution}</span>
        {block.kind && <span className="label text-brown">{quoteKinds[block.kind] ?? block.kind}</span>}
        {block.note && <span className="text-sm italic text-brown">{block.note}</span>}
      </figcaption>
    </figure>
  );
}

// ------------------------------------------------------------------ fact
export function FactBlock({ block }) {
  return (
    <aside className="relative mx-auto max-w-xl rotate-[0.8deg]">
      <div className="tape tape-left relative sketch-soft bg-mustard/90 p-5 pt-6 shadow-ink-sm sm:p-6">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" aria-hidden="true" />
          <p className="font-hand text-2xl leading-none">{block.heading ?? "Did you know?"}</p>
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
  versions: { icon: GitBranch, bg: "bg-sage/60", label: "Versions differ" },
  context: { icon: Info, bg: "bg-dusk/40", label: "Context" },
  highlight: { icon: Highlighter, bg: "bg-paper-light", label: "Worth remembering" },
};
export function CalloutBlock({ block }) {
  const s = calloutStyles[block.variant] ?? calloutStyles.highlight;
  const Icon = s.icon;
  return (
    <aside className={`mx-auto max-w-2xl border-l-4 border-ink ${s.bg} p-5 sm:p-6`} style={{ borderRadius: "4px 18px 22px 4px / 4px 22px 18px 4px" }}>
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-terracotta" aria-hidden="true" />
        <Label tone="terracotta">{s.label}</Label>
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
    <div className="flex items-center justify-center gap-4 py-2 text-terracotta" role="separator">
      <Asterisk className="h-4 w-4" />
      <Asterisk className="h-5 w-5 text-mustard" />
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
      <Link href={`/stories/${s.slug}`} className="group flex items-center gap-4 sketch bg-paper-light p-4 shadow-ink-sm transition hover:-translate-y-0.5 hover:shadow-ink">
        <StoryCover cover={s.cover} className="h-20 w-20 shrink-0" />
        <span className="min-w-0 flex-1">
          <span className="label text-terracotta">Related story · {s.readingTime} min</span>
          <span className="mt-0.5 block font-display text-xl font-semibold leading-tight group-hover:text-terracotta">{s.title}</span>
          {block.note && <span className="mt-0.5 block text-brown">{block.note}</span>}
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </aside>
  );
}
