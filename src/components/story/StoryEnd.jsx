import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import StoryCard from "../cards/StoryCard";
import CharacterCard from "../cards/CharacterCard";
import { ButtonLink } from "../ui/Button";
import { Label, Note } from "../ui/Label";
import { Sparkle, Squiggle } from "../doodles/Doodles";

const sourceTypes = {
  primary: "Primary text",
  translation: "Translation",
  secondary: "Scholarship",
  retelling: "Retelling",
};

export default function StoryEnd({ story, characters, related, collections, cultureNames }) {
  return (
    <section aria-labelledby="story-end" className="mt-24 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <Sparkle className="mx-auto h-8 w-8 text-mustard" />
          <Label tone="terracotta" className="mt-3 block">The end · for now</Label>
          <h2 id="story-end" className="mt-2 font-display text-[clamp(2.2rem,5vw,3.4rem)] font-semibold leading-none">What you just discovered</h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-[1.3fr_1fr]">
          <ol className="space-y-4">
            {story.summary?.discovered?.map((item, i) => (
              <li key={i} className="flex gap-3 text-lg leading-snug">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-sage">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ol>
          {story.summary?.takeaway && (
            <figure className="relative self-start sketch-alt bg-mustard p-6 shadow-ink rotate-1">
              <Label tone="ink">Important takeaway</Label>
              <p className="mt-2 font-display text-2xl italic leading-snug">{story.summary.takeaway}</p>
            </figure>
          )}
        </div>

        {characters.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center gap-3">
              <h3 className="font-display text-3xl font-semibold">Key characters</h3>
              <Note className="hidden text-xl sm:inline-block">tap to meet them properly</Note>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
              {characters.map((c) => (
                <li key={c.id}>
                  <CharacterCard character={c} size="sm" />
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Sources */}
        <div id="sources" className="mt-20 scroll-mt-24 border-t-2 border-ink pt-10">
          <div className="grid gap-8 md:grid-cols-[1fr_1.6fr]">
            <div>
              <h3 className="font-display text-3xl font-semibold">Sources & versions</h3>
              <p className="mt-2 text-brown">
                Myths exist in many versions. This retelling follows the sources listed here and notes where they disagree.{" "}
                <Link href="/sources" className="underline decoration-dotted">How we research stories</Link>.
              </p>
              {story.editorial?.note && (
                <p className="mt-4 flex gap-2 rounded-lg bg-paper-deep p-3 text-sm leading-snug">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold">Editorial status:</strong> {story.editorial.note}
                  </span>
                </p>
              )}
            </div>
            <ol className="space-y-4">
              {story.sources?.map((s, i) => (
                <li key={i} className="flex gap-4 border-b border-dashed border-ink/25 pb-4">
                  <span className="font-mono text-sm text-terracotta">[{i + 1}]</span>
                  <div>
                    <p className="font-display text-lg font-semibold italic leading-tight">
                      {s.url ? <a href={s.url} rel="noopener noreferrer" target="_blank" className="underline">{s.title}</a> : s.title}
                    </p>
                    {s.author && <p className="text-brown">{s.author}</p>}
                    <p className="mt-1 flex flex-wrap gap-x-3 text-sm">
                      <span className="label text-ink">{sourceTypes[s.type] ?? s.type}</span>
                      {s.note && <span className="text-brown">{s.note}</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-display text-3xl font-semibold">Where to next?</h3>
              <Squiggle className="h-4 w-24 text-terracotta" />
            </div>
            <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s, i) => (
                <StoryCard key={s.id} story={s} cultureName={cultureNames[s.culture]} tilt={[-1, 1, -0.5][i]} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-20 flex flex-col items-center gap-4 sketch bg-sage/60 px-6 py-10 text-center">
          {collections.length > 0 && (
            <p className="text-lg">
              Part of{" "}
              {collections.map((c, i) => (
                <span key={c.id}>
                  {i > 0 && (i === collections.length - 1 ? " and " : ", ")}
                  <Link href={`/collections/${c.slug}`} className="font-display font-semibold italic underline decoration-wavy decoration-terracotta underline-offset-4">
                    {c.title}
                  </Link>
                </span>
              ))}
              .
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/explore">Explore more stories</ButtonLink>
            <ButtonLink href={`/random?not=${story.slug}`} variant="secondary" prefetch={false}>
              Surprise me
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
