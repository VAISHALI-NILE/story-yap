import Link from "next/link";
import { Star } from "../doodles/Doodles";

// Wordmark: inscriptional capitals over a book-hand "Lore", with a rosette.
export default function Logo({ className = "" }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2 ${className}`} aria-label="Little Lore — home">
      <Star className="h-6 w-6 text-gold transition-transform duration-700 group-hover:rotate-45" />
      <span className="flex flex-col leading-none">
        <span className="font-caps text-[0.62rem] font-semibold tracking-[0.42em] text-sepia">Little</span>
        <span className="-mt-0.5 font-display text-[1.9rem] font-semibold italic leading-none text-oxblood sm:text-[2.1rem]">Lore</span>
      </span>
    </Link>
  );
}
