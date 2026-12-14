import Illustration from "@/components/illustrations/Illustration";
import { objects } from "@/components/illustrations/objects";
import { portraits } from "@/components/illustrations/portrait";
import SectionHeading from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Stamp, Label, Note } from "@/components/ui/Label";
import { Star, Sparkle, CurlyArrow, Squiggle, ScribbleCircle, Asterisk } from "@/components/doodles/Doodles";

export const metadata = { title: "Style guide", robots: { index: false } };

const palette = [
  ["Warm paper", "#F4EFE4", "bg-paper"],
  ["Sage", "#C5CE99", "bg-sage"],
  ["Mustard", "#E8B94F", "bg-mustard"],
  ["Terracotta", "#A94E43", "bg-terracotta"],
  ["Dark ink", "#25231F", "bg-ink"],
  ["Muted brown", "#786D60", "bg-brown"],
  ["Dusk (accent)", "#9DB3BF", "bg-dusk"],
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
            <div key={n} className="sketch-soft bg-paper-light p-2">
              <div className={`h-20 rounded-lg border-2 border-ink ${cls}`} />
              <p className="mt-2 font-display font-semibold">{n}</p>
              <p className="font-mono text-xs text-brown">{hex}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2" aria-label="Type">
        <div className="sketch bg-paper-light p-6">
          <Label>Display · Fraunces</Label>
          <p className="mt-2 font-display text-5xl font-semibold italic">Big stories.</p>
          <Label className="mt-6 block">Reading · Newsreader</Label>
          <p className="prose-lore mt-2">Downriver, a charioteer named Adhiratha found the basket.</p>
          <Label className="mt-6 block">Annotation · Caveat</Label>
          <Note className="mt-2 text-2xl">a jar, not a box!</Note>
          <Label className="mt-6 block">Label · DM Mono</Label>
          <p className="label mt-2">Greek mythology · 5 min</p>
        </div>
        <div className="sketch-alt bg-paper-light p-6">
          <Label>Buttons & stamps</Label>
          <div className="mt-4 flex flex-wrap gap-3">
            <ButtonLink href="/explore">Primary</ButtonLink>
            <ButtonLink href="/explore" variant="secondary">Secondary</ButtonLink>
            <ButtonLink href="/explore" variant="accent">Accent</ButtonLink>
            <ButtonLink href="/explore" variant="ghost">Ghost</ButtonLink>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Stamp color="mustard">Mythology</Stamp>
            <Stamp color="sage">Folklore</Stamp>
            <Stamp color="terracotta">Epic</Stamp>
            <Stamp color="dusk">History</Stamp>
          </div>
          <Label className="mt-6 block">Marks</Label>
          <div className="mt-3 flex flex-wrap items-center gap-5 text-terracotta">
            <Star className="h-8 w-8" />
            <Star className="h-8 w-8 text-mustard" filled />
            <Sparkle className="h-8 w-8 text-mustard" />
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
            <li key={n} className="sketch-soft bg-paper-light p-2 text-center">
              <Illustration name={n} accent={["mustard", "sage", "terracotta", "dusk"][i % 4]} className="mx-auto aspect-square w-full" />
              <span className="font-mono text-[0.62rem] text-brown">{n}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
