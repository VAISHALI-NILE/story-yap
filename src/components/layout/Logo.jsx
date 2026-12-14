import Link from "next/link";
import { Sparkle } from "../doodles/Doodles";

export default function Logo({ className = "" }) {
  return (
    <Link href="/" className={`group inline-flex items-end gap-1.5 ${className}`} aria-label="Little Lore — home">
      <span className="relative font-display text-[1.75rem] sm:text-[2rem] font-semibold italic leading-none tracking-tight text-ink [font-variation-settings:'SOFT'_100,'WONK'_1]">
        Little
        <span className="not-italic font-bold text-terracotta"> Lore</span>
        <svg className="absolute -bottom-1.5 left-0 w-full h-2 text-mustard" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 8 C 40 3, 80 11, 120 6 S 180 4, 198 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </span>
      <Sparkle className="w-4 h-4 mb-5 text-mustard transition-transform duration-500 group-hover:rotate-90" />
    </Link>
  );
}
