import Illustration from "../illustrations/Illustration";
import { ButtonLink } from "../ui/Button";
import { Label, Note } from "../ui/Label";
import { CurlyArrow, Sparkle, Star, ScribbleCircle, StraightArrow } from "../doodles/Doodles";
import { Shuffle, ArrowRight } from "lucide-react";

// A taped-down cut-out in the hero collage.
function Cutout({ name, accent, bg, className, tilt, round = false, label }) {
  return (
    <div className={`absolute ${className}`} style={{ "--tilt": `${tilt}deg`, transform: `rotate(${tilt}deg)` }}>
      <div
        className={`tape relative overflow-hidden border-2 border-ink shadow-ink ${round ? "rounded-full" : "sketch-soft"}`}
        style={{ backgroundColor: bg }}
      >
        <div className="absolute inset-0 dots opacity-50" aria-hidden="true" />
        <Illustration name={name} accent={accent} className="relative h-full w-full p-2" title={label} />
      </div>
    </div>
  );
}

export default function Hero({ storyCount, cultureCount }) {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-10 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:px-8 lg:pb-20">
        <div className="relative z-10 animate-rise">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Label tone="terracotta" className="whitespace-nowrap">Vol. 01</Label>
            <span className="hidden h-px w-10 bg-ink/40 sm:block" aria-hidden="true" />
            <Label>{storyCount} stories · {cultureCount} cultures · new chapters monthly</Label>
          </div>
          <h1 id="hero-title" className="mt-5 font-display text-[clamp(2.9rem,8.4vw,6.4rem)] font-semibold leading-[0.92] tracking-[-0.025em]">
            The world is full of{" "}
            <span className="relative inline-block italic text-terracotta">
              stories.
              <ScribbleCircle className="absolute -inset-x-4 -inset-y-2 h-[130%] w-[115%] text-mustard" />
            </span>
            <span className="mt-4 block text-[0.48em] font-normal italic leading-[1.05] text-brown [font-variation-settings:'SOFT'_100,'WONK'_1]">
              You just haven&apos;t heard them all.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink/85">
            From ancient gods to forgotten legends, discover the stories that shaped our world — in illustrated chapters you can read on the bus.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/random" prefetch={false}>
              <Shuffle className="h-4 w-4" aria-hidden="true" /> Find me a story
            </ButtonLink>
            <ButtonLink href="/explore" variant="secondary">
              Explore the collection <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-6 hidden items-center gap-2 text-terracotta sm:flex">
            <CurlyArrow className="h-8 w-14 -scale-y-100" />
            <Note tilt={-2}>3–7 minutes each. Promise.</Note>
          </div>
        </div>

        {/* Collage */}
        <div className="relative mx-auto h-[22rem] w-full max-w-[34rem] xs:h-[26rem] sm:h-[32rem] lg:h-[36rem]" aria-label="A collage of characters from the stories" role="group">
          <div className="absolute left-[8%] top-[6%] h-[78%] w-[80%] rounded-[46%_54%_50%_50%/52%_44%_56%_48%] border-2 border-dashed border-ink/40 bg-sage/60" aria-hidden="true" />
          <Sparkle className="absolute right-[6%] top-[2%] h-8 w-8 text-mustard animate-float" />
          <Star className="absolute bottom-[10%] left-[2%] h-7 w-7 text-terracotta" />
          <Star className="absolute left-[46%] top-[1%] h-5 w-5 text-ink" filled />

          <Cutout name="medusa-portrait" accent="mustard" bg="#C5CE99" tilt={-6} label="Medusa" className="left-[4%] top-[10%] h-[44%] w-[38%] animate-float" />
          <Cutout name="karna-portrait" accent="terracotta" bg="#E8B94F" tilt={4} label="Karna" className="left-[38%] top-[4%] h-[48%] w-[40%]" />
          <Cutout name="kitsune" accent="mustard" bg="#F4EFE4" tilt={-3} round label="A nine-tailed kitsune" className="right-[0%] top-[42%] h-[34%] w-[34%]" />
          <Cutout name="anubis" accent="mustard" bg="#9DB3BF" tilt={5} label="Anubis" className="left-[10%] top-[56%] h-[38%] w-[32%]" />
          <Cutout name="jar" accent="terracotta" bg="#FAF7F0" tilt={-4} label="Pandora's jar" className="left-[44%] top-[58%] h-[34%] w-[26%]" />

          {/* annotations */}
          <div className="absolute right-[-2%] top-[8%] hidden w-36 text-terracotta xs:block" aria-hidden="true">
            <Note tilt={6} className="text-lg sm:text-xl">son of the sun, raised by a charioteer</Note>
            <StraightArrow className="ml-0 mt-1 h-5 w-10 rotate-[150deg]" />
          </div>
          <div className="absolute bottom-[0%] right-[2%] w-32 text-right text-terracotta" aria-hidden="true">
            <CurlyArrow className="ml-auto h-8 w-14 rotate-[200deg]" />
            <Note tilt={-4} className="text-lg sm:text-xl">a jar, not a box!</Note>
          </div>
          <div className="absolute left-[-1%] top-[0%] text-terracotta" aria-hidden="true">
            <Note tilt={-8} className="text-lg sm:text-xl">it&apos;s complicated</Note>
          </div>
        </div>
      </div>
    </section>
  );
}
