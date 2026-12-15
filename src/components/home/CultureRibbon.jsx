// A carved frieze of culture names between sections, like the lettering
// over a museum's gallery doors.
export default function CultureRibbon({ cultures }) {
  const items = [...cultures, ...cultures];
  return (
    <div className="relative overflow-hidden border-y border-gold bg-ink py-1" aria-hidden="true">
      <div className="border-y border-gold/50 py-2.5">
        <div className="flex w-max animate-[ribbon_70s_linear_infinite] gap-10 whitespace-nowrap motion-reduce:animate-none">
          {items.map((c, i) => (
            <span key={`${c.id}-${i}`} className="flex items-center gap-10 font-caps text-sm font-semibold tracking-[0.32em] text-gold">
              {c.label}
              <span className="text-[0.6rem] text-paper/60">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
