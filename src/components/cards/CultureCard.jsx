import Link from "next/link";
import Illustration from "../illustrations/Illustration";
import { accentColors } from "../illustrations/Illustration";

// Category card for "Pick your curiosity": a cut-out drawing on a coloured
// tab, taped to the page.
export default function CultureCard({ title, blurb, href, illustration, accent = "mustard", count, index = 0 }) {
  const tilt = [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9][index % 6];
  return (
    <Link
      href={href}
      className={`group tape ${index % 2 ? "tape-sage" : ""} relative block bg-paper-light sketch-soft p-3 pt-5 sm:p-4 shadow-ink-sm transition-all duration-300 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-ink focus-visible:rotate-0`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div className="relative mx-auto aspect-square w-full max-w-[13rem] overflow-hidden rounded-full border-2 border-ink" style={{ backgroundColor: accentColors[accent] }}>
        <div className="absolute inset-0 dots opacity-60" aria-hidden="true" />
        <Illustration
          name={illustration}
          accent={accent === "mustard" ? "terracotta" : "mustard"}
          className="relative h-full w-full p-3 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
        />
      </div>
      <div className="mt-4 text-center">
        <h3 className="font-display text-lg font-semibold leading-tight sm:text-2xl group-hover:text-terracotta">{title}</h3>
        <p className="mt-1 hidden text-brown sm:block">{blurb}</p>
        <p className="mt-2 font-hand text-lg text-terracotta sm:mt-3 sm:text-xl">
          {count} {count === 1 ? "story" : "stories"} →
        </p>
      </div>
    </Link>
  );
}
