"use client";
import { useEffect, useId, useRef, useState } from "react";
import { parseInline } from "@/lib/annotations";

// A tappable annotated term with a small handwritten-style note.
export function Annotation({ term, note }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span ref={ref} className="relative inline">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={`inline cursor-help rounded-sm px-0.5 font-[inherit] text-[length:inherit] underline decoration-oxblood decoration-dotted decoration-2 underline-offset-[5px] transition-colors hover:bg-gold/40 ${open ? "bg-gold/50" : ""}`}
      >
        {term}
        <sup className="ml-0.5 font-caps text-[0.6em] text-oxblood" aria-hidden="true">✶</sup>
      </button>
      <span
        id={id}
        role="note"
        hidden={!open}
        className="absolute left-0 top-full z-30 mt-2 block w-[min(18rem,78vw)] frame bg-paper-light p-3 text-left shadow-mount-sm animate-rise"
      >
        <span className="block font-gloss text-xl leading-tight text-oxblood">{term}</span>
        <span className="mt-1 block font-serif text-base leading-snug text-ink">{note}</span>
      </span>
    </span>
  );
}

export default function InlineText({ text }) {
  return parseInline(text).map((t, i) => {
    if (t.type === "annotation") return <Annotation key={i} term={t.term} note={t.note} />;
    if (t.type === "em") return <em key={i}>{t.value}</em>;
    return <span key={i}>{t.value}</span>;
  });
}
