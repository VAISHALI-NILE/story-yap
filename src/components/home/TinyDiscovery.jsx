"use client";
import Link from "next/link";
import { useState } from "react";
import { RefreshCw, ArrowRight } from "lucide-react";
import Illustration from "../illustrations/Illustration";
import { Label } from "../ui/Label";
import { Sparkle } from "../doodles/Doodles";

// A museum object label: one small finding, beautifully set. The server
// picks today's label; readers can flip through the rest.
export default function TinyDiscovery({ discoveries, startIndex = 0, storySlugs }) {
  const [i, setI] = useState(startIndex);
  const d = discoveries[i];
  if (!d) return null;
  const slug = storySlugs[d.storyId];
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="relative grid gap-8 overflow-hidden frame bg-paper-light p-7 shadow-mount-lg sm:grid-cols-[1fr_auto] sm:p-12">
        <div className="relative" aria-live="polite">
          <div className="flex items-center gap-2">
            <Sparkle className="h-5 w-5 text-gold" />
            <Label tone="oxblood">{i === startIndex ? "Today's tiny discovery" : "Another tiny discovery"}</Label>
          </div>
          <h3 className="mt-3 font-display text-[2.3rem] font-semibold italic leading-[1.02] sm:text-5xl">{d.question}</h3>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">{d.answer}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {slug && (
              <Link href={`/stories/${slug}`} className="inline-flex items-center gap-2 font-caps text-xs uppercase tracking-[0.14em] underline decoration-gold decoration-2 underline-offset-4 hover:text-oxblood">
                Read the full story <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setI((n) => (n + 1) % discoveries.length)}
              className="inline-flex min-h-11 items-center gap-2 font-caps text-xs uppercase tracking-[0.14em] text-sepia hover:text-ink"
            >
              <RefreshCw className="h-4 w-4" /> Another one
            </button>
          </div>
        </div>
        <div className="niche relative mx-auto hidden h-56 w-44 place-items-center overflow-hidden bg-verdigris sm:grid">
          <Illustration name={d.illustration} accent="gold" className="h-36 w-36" plate sizes="176px" />
        </div>
      </div>
    </div>
  );
}
