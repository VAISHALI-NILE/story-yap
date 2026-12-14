import Illustration, { accentColors } from "../illustrations/Illustration";
import { ButtonLink } from "../ui/Button";
import { Label } from "../ui/Label";
import { Squiggle } from "../doodles/Doodles";
import { Shuffle, ArrowRight } from "lucide-react";
import * as motion from "motion/react-client";

// A plate hung on the gallery wall, with its catalogue placard underneath.
function Exhibit({ name, accent, title, culture, no, arched = false, className = "", priority = false, sizes, order = 0 }) {
  return (
    <motion.figure
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: -40, rotate: order % 2 ? 4 : -4 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 70, damping: 12, delay: 0.25 + order * 0.18 }}
      whileHover={{ y: -6, scale: 1.03 }}
    >
      <div
        className={`${arched ? "niche" : "frame"} relative h-full w-full overflow-hidden bg-paper-light shadow-mount-lg`}
        style={{ backgroundColor: accentColors[accent] }}
      >
        <div className="absolute inset-0 hatch opacity-30" aria-hidden="true" />
        <Illustration
          name={name}
          accent={accent === "gold" ? "oxblood" : "gold"}
          title={title}
          plate
          priority={priority}
          sizes={sizes}
          className="relative h-full w-full p-3"
        />
      </div>
      <figcaption className="placard absolute -bottom-4 left-2 px-2 py-1 sm:left-3 sm:px-3 sm:py-1.5">
        <span className="block whitespace-nowrap font-display text-sm font-semibold italic leading-none sm:text-base">{title}</span>
        <span className="label mt-1 hidden whitespace-nowrap text-[0.58rem] text-sepia sm:block">
          {culture} · Cat. {no}
        </span>
      </figcaption>
    </motion.figure>
  );
}

export default function Hero({ storyCount, cultureCount }) {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-8 lg:pb-24">
        <div className="relative z-10 animate-rise">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Label tone="oxblood" className="whitespace-nowrap">Volume I</Label>
            <span className="hidden h-px w-10 bg-gold sm:block" aria-hidden="true" />
            <Label>{storyCount} stories · {cultureCount} cultures · new rooms monthly</Label>
          </div>
          <h1 id="hero-title" className="mt-6 font-display text-[clamp(3rem,8.6vw,6.6rem)] font-semibold leading-[0.9] tracking-[-0.02em]">
            The world is full of <span className="italic text-oxblood">stories.</span>
            <span className="mt-5 block text-[0.46em] font-medium italic leading-[1.08] text-sepia">
              You just haven&apos;t heard them all.
            </span>
          </h1>
          <Squiggle className="mt-7 h-4 w-40 text-gold" />
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink/85">
            From ancient gods to forgotten legends, walk through a gallery of the stories that shaped our world, told in short illustrated chapters you can read on the bus.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/random" prefetch={false}>
              <Shuffle className="h-4 w-4" aria-hidden="true" /> Find me a story
            </ButtonLink>
            <ButtonLink href="/explore" variant="secondary">
              Explore the collection <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <p className="mt-6 font-gloss text-lg italic text-sepia">Each story takes three to seven minutes.</p>
        </div>

        {/* Gallery wall */}
        <div className="relative mx-auto h-[25rem] w-full max-w-[34rem] xs:h-[28rem] sm:h-[34rem] lg:h-[38rem]" role="group" aria-label="Plates from the collection">
          <div className="absolute inset-x-[6%] inset-y-[4%] border border-gold/60 bg-paper-deep/60" aria-hidden="true" />
          <Exhibit name="karna-portrait" order={0} accent="gold" title="Karna" culture="India" no="001" arched priority sizes="(min-width: 1024px) 20rem, 55vw" className="left-[29%] top-[2%] h-[56%] w-[42%]" />
          <Exhibit name="medusa-portrait" order={1} accent="verdigris" title="Medusa" culture="Greece" no="014" sizes="(min-width: 1024px) 13rem, 35vw" className="left-[1%] top-[30%] h-[36%] w-[27%]" />
          <Exhibit name="kitsune" order={2} accent="oxblood" title="Kitsune" culture="Japan" no="027" sizes="(min-width: 1024px) 13rem, 35vw" className="right-[1%] top-[24%] h-[36%] w-[27%]" />
          <Exhibit name="anubis" order={3} accent="lapis" title="Anubis" culture="Egypt" no="031" sizes="(min-width: 1024px) 13rem, 35vw" className="left-[14%] top-[72%] h-[24%] w-[30%]" />
          <Exhibit name="jar" order={4} accent="gold" title="Pandora's jar" culture="Greece" no="019" sizes="(min-width: 1024px) 13rem, 35vw" className="right-[14%] top-[70%] h-[24%] w-[28%]" />
        </div>
      </div>
    </section>
  );
}
