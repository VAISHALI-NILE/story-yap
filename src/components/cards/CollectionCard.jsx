import Link from "next/link";
import Illustration, { accentColors } from "../illustrations/Illustration";
import { Label, Note } from "../ui/Label";

// A collection looks like a little stack of booklets.
export default function CollectionCard({ collection, storyCount, minutes, className = "" }) {
  const bg = accentColors[collection.accent] ?? collection.accent;
  return (
    <Link href={`/collections/${collection.slug}`} className={`group relative block pr-3 ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 translate-x-2 translate-y-3 frame bg-paper-deep" aria-hidden="true" />
        <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 frame bg-paper-light" aria-hidden="true" />
        <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden frame transition-transform duration-300 group-hover:-translate-y-1" style={{ backgroundColor: bg }}>
          <div className="absolute inset-0 hatch opacity-40" aria-hidden="true" />
          <Illustration name={collection.illustration} accent={collection.accent === "gold" ? "oxblood" : "gold"} className="relative h-[78%] w-[78%]" />
          <span className="absolute bottom-3 left-3 z-10 border border-ink bg-paper px-3 py-1 label text-ink">
            {storyCount} {storyCount === 1 ? "story" : "stories"} · {minutes} min
          </span>
        </div>
      </div>
      <div className="mt-6">
        <Label>Collection</Label>
        <h3 className="mt-1 font-display text-2xl font-semibold leading-tight group-hover:text-oxblood">{collection.title}</h3>
        <p className="mt-1 text-sepia">{collection.description}</p>
        {collection.note && <Note className="mt-2 text-lg">({collection.note})</Note>}
      </div>
    </Link>
  );
}
