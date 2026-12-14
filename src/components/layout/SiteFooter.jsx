import Link from "next/link";
import Logo from "./Logo";
import { Label } from "../ui/Label";
import Illustration from "../illustrations/Illustration";
import { Squiggle, Star } from "../doodles/Doodles";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/explore", label: "All stories" },
      { href: "/collections", label: "Collections" },
      { href: "/characters", label: "Characters" },
      { href: "/explore?length=quick", label: "Quick reads" },
    ],
  },
  {
    title: "Little Lore",
    links: [
      { href: "/about", label: "About Little Lore" },
      { href: "/sources", label: "Sources & methodology" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];

// Social accounts don't exist yet; shown as labelled placeholders, not links.
const socials = ["Instagram", "Pinterest", "Newsletter"];

export default function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t-2 border-ink bg-ink text-paper">
      <div className="pointer-events-none absolute -top-[4.5rem] right-6 hidden h-28 w-28 rotate-6 sm:block md:right-16">
        <Illustration name="kitsune" accent="terracotta" className="h-full w-full [&_*]:[stroke:#25231F]" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="inline-block rounded-2xl bg-paper px-3 py-2">
            <Logo />
          </div>
          <p className="mt-5 max-w-sm text-lg text-paper/85">
            An illustrated archive of myths, folklore and the stories behind the words we use. Big stories, little chapters.
          </p>
          <p className="mt-4 inline-block -rotate-2 font-hand text-xl text-mustard">every story lists its sources ↓</p>
          <Squiggle className="mt-2 h-4 w-28 text-mustard" />
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <Label tone="paper" className="opacity-70">
              {col.title}
            </Label>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-lg text-paper/90 underline-offset-4 hover:text-mustard hover:underline hover:decoration-wavy">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-paper/20 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper/60">
          © {new Date().getFullYear()} Little Lore · Stories retold with care
        </p>
        <ul className="flex flex-wrap items-center gap-2" aria-label="Social channels (coming soon)">
          {socials.map((s) => (
            <li key={s} className="flex items-center gap-1.5 rounded-full border border-paper/30 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/80">
              <Star className="h-3 w-3" /> {s} <span className="sr-only">(coming soon)</span>
              <span aria-hidden="true" className="text-paper/75">· soon</span>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
