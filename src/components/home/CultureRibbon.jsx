// A slightly crooked ribbon of culture names between sections.
export default function CultureRibbon({ cultures }) {
  const items = [...cultures, ...cultures];
  return (
    <div className="overflow-hidden py-2">
    <div className="relative -rotate-1 overflow-hidden border-y-2 border-ink bg-mustard py-3" aria-hidden="true">
      <div className="flex w-max animate-[ribbon_60s_linear_infinite] gap-8 whitespace-nowrap motion-reduce:animate-none">
        {items.map((c, i) => (
          <span key={`${c.id}-${i}`} className="flex items-center gap-8 font-display text-2xl italic">
            {c.label}
            <span className="text-terracotta not-italic">✶</span>
          </span>
        ))}
      </div>
    </div>
    </div>
  );
}
