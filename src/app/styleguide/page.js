import Illustration from "@/components/illustrations/Illustration";
import { objects } from "@/components/illustrations/objects";
import { portraits } from "@/components/illustrations/portrait";
import SectionHeading from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Stamp, Label, Note } from "@/components/ui/Label";
import { Star, Sparkle, CurlyArrow, Squiggle, ScribbleCircle, Asterisk } from "@/components/doodles/Doodles";

export const metadata = { title: "Style guide", robots: { index: false } };

const palette = [
  ["Warm paper", "#F1EADB", "bg-paper"],
  ["Sage", "#B7C6B0", "bg-verdigris"],
  ["Mustard", "#C8A45A", "bg-gold"],
  ["Terracotta", "#7E2A30", "bg-oxblood"],
  ["Dark ink", "#1D1915", "bg-ink"],
  ["Muted brown", "#6A5A46", "bg-sepia"],
  ["Dusk (accent)", "#C6D0E2", "bg-lapis-pale"],
];

export default function Styleguide() {
  const names = [...Object.keys(portraits), ...Object.keys(objects)];
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading kicker="Design system" title="The Little Lore style guide" intro="Tokens, type, marks and every drawing in the illustration library." as="h1" />

      <section className="mt-12" aria-label="Colour">
        <Label>Colour</Label>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {palette.map(([n, hex, cls]) => (
            <div key={n} className="frame bg-paper-light p-2">
              <div className={`h-20 rounded-lg border border-ink ${cls}`} />
              <p className="mt-2 font-display font-semibold">{n}</p>
              <p className="font-caps text-xs text-sepia">{hex}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2" aria-label="Type">
        <div className="frame bg-paper-light p-6">
          <Label>Display · Fraunces</Label>
          <p className="mt-2 font-display text-5xl font-semibold italic">Big stories.</p>
          <Label className="mt-6 block">Reading · Newsreader</Label>
          <p className="prose-lore mt-2">Downriver, a charioteer named Adhiratha found the basket.</p>
          <Label className="mt-6 block">Annotation · Caveat</Label>
          <Note className="mt-2 text-2xl">a jar, not a box!</Note>
          <Label className="mt-6 block">Label · DM Mono</Label>
          <p className="label mt-2">Greek mythology · 5 min</p>
        </div>
        <div className="frame bg-paper-light p-6">
          <Label>Buttons & stamps</Label>
          <div className="mt-4 flex flex-wrap gap-3">
            <ButtonLink href="/explore">Primary</ButtonLink>
            <ButtonLink href="/explore" variant="secondary">Secondary</ButtonLink>
            <ButtonLink href="/explore" variant="accent">Accent</ButtonLink>
            <ButtonLink href="/explore" variant="ghost">Ghost</ButtonLink>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Stamp color="gold">Mythology</Stamp>
            <Stamp color="verdigris">Folklore</Stamp>
            <Stamp color="oxblood">Epic</Stamp>
            <Stamp color="lapis">History</Stamp>
          </div>
          <Label className="mt-6 block">Marks</Label>
          <div className="mt-3 flex flex-wrap items-center gap-5 text-oxblood">
            <Star className="h-8 w-8" />
            <Star className="h-8 w-8 text-gold" filled />
            <Sparkle className="h-8 w-8 text-gold" />
            <Asterisk className="h-7 w-7" />
            <CurlyArrow className="h-10 w-16" />
            <Squiggle className="h-4 w-24" />
            <ScribbleCircle className="h-12 w-28" />
          </div>
        </div>
      </section>

      <section className="mt-12" aria-label="Illustrations">
        <Label>Illustration library · {names.length} drawings</Label>
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
          {names.map((n, i) => (
            <li key={n} className="frame bg-paper-light p-2 text-center">
              <Illustration name={n} accent={["gold", "verdigris", "oxblood", "lapis"][i % 4]} className="mx-auto aspect-square w-full" />
              <span className="font-caps text-[0.62rem] text-sepia">{n}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
