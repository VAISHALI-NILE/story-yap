import Link from "next/link";
import Illustration from "../illustrations/Illustration";
import { accentColors } from "../illustrations/Illustration";

// Category card for "Pick your curiosity": a gallery room's door, with the
// room's emblem in an arched niche and photo-corner mounts.
export default function CultureCard({ title, blurb, href, illustration, accent = "gold", count }) {
  return (
    <Link
      href={href}
      className={`group mount relative block bg-paper-light frame p-3 pt-5 sm:p-4 shadow-mount-sm transition-all duration-300 hover:shadow-mount `}
    >
      <div className="niche relative mx-auto aspect-[4/4.6] w-full max-w-[12rem] overflow-hidden" style={{ backgroundColor: accentColors[accent] }}>
        <div className="absolute inset-0 hatch opacity-25" aria-hidden="true" />
        <Illustration
          name={illustration}
          accent={accent === "gold" ? "oxblood" : "gold"}
          className="relative h-full w-full p-3 pt-5 transition-transform duration-500 group-hover:scale-105"
          plate
          sizes="200px"
        />
      </div>
      <div className="mt-4 text-center">
        <h3 className="font-display text-lg font-semibold leading-tight sm:text-2xl group-hover:text-oxblood">{title}</h3>
        <p className="mt-1 hidden text-sepia sm:block">{blurb}</p>
        <p className="mt-2 label text-oxblood sm:mt-3">
          {count} {count === 1 ? "story" : "stories"} →
        </p>
      </div>
    </Link>
  );
}
