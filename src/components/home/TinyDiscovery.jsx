"use client";
import Link from "next/link";
import { useState } from "react";
import { RefreshCw, ArrowRight } from "lucide-react";
import Illustration from "../illustrations/Illustration";
import { Label } from "../ui/Label";
import { Sparkle } from "../doodles/Doodles";

// An index card on ruled paper. The server picks today's card; readers can
// flip through the rest.
export default function TinyDiscovery({ discoveries, startIndex = 0, storySlugs }) {
  const [i, setI] = useState(startIndex);
  const d = discoveries[i];
  if (!d) return null;
  const slug = storySlugs[d.storyId];
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="absolute inset-0 translate-x-2 translate-y-3 rotate-1 sketch-soft bg-terracotta" aria-hidden="true" />
      <div className="relative grid gap-6 overflow-hidden sketch-soft bg-paper-light p-6 sm:grid-cols-[1fr_auto] sm:p-10">
        <div className="absolute inset-y-0 left-10 w-px bg-terracotta/40 sm:left-16" aria-hidden="true" />
        <div className="absolute inset-0 ruled opacity-80" aria-hidden="true" />
        <div className="relative pl-6 sm:pl-10" aria-live="polite">
          <div className="flex items-center gap-2">
            <Sparkle className="h-5 w-5 text-mustard" />
            <Label tone="terracotta">{i === startIndex ? "Today's tiny discovery" : "Another tiny discovery"}</Label>
          </div>
          <h3 className="mt-3 font-hand text-[2.4rem] leading-[1.05] sm:text-5xl">{d.question}</h3>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">{d.answer}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {slug && (
              <Link href={`/stories/${slug}`} className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] underline decoration-wavy decoration-terracotta underline-offset-4 hover:text-terracotta">
                Read the full story <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setI((n) => (n + 1) % discoveries.length)}
              className="inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-brown hover:text-ink"
            >
              <RefreshCw className="h-4 w-4" /> Another one
            </button>
          </div>
        </div>
        <div className="relative mx-auto hidden h-44 w-44 rotate-3 place-items-center rounded-full border-2 border-ink bg-sage sm:grid">
          <Illustration name={d.illustration} accent="mustard" className="h-36 w-36" />
        </div>
      </div>
    </div>
  );
}
