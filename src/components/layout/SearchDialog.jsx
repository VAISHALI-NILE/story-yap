"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X, ArrowRight, Loader2 } from "lucide-react";
import Illustration from "../illustrations/Illustration";
import { searchEverything } from "@/lib/search";
import { Label } from "../ui/Label";

let indexPromise = null;
function loadIndex() {
  if (!indexPromise) {
    indexPromise = fetch("/api/search-index")
      .then((r) => {
        if (!r.ok) throw new Error(`Search index failed (${r.status})`);
        return r.json();
      })
      .catch((err) => {
        indexPromise = null;
        throw err;
      });
  }
  return indexPromise;
}

const suggestions = ["Karna", "Medusa", "Trickster", "Moon", "Ragnarök", "Expressions"];
const typeLabel = { story: "Story", character: "Character", collection: "Collection" };

export default function SearchDialog({ open, onClose }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(null);
  const [error, setError] = useState(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    loadIndex()
      .then((data) => alive && setIndex(data))
      .catch(() => alive && setError("Search is unavailable right now. Try the Explore page instead."));
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const prev = document.activeElement;
    return () => {
      alive = false;
      clearTimeout(t);
      prev?.focus?.();
    };
  }, [open]);

  const results = useMemo(
    () => (index && query.trim() ? searchEverything(index, query, index.cultureNames, 10) : []),
    [index, query],
  );

  if (!open) return null;

  const go = (href) => {
    onClose();
    setQuery("");
    router.push(href);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) go(results[active].href);
      else if (query.trim()) go(`/explore?q=${encodeURIComponent(query.trim())}`);
    } else if (e.key === "Tab") {
      // Keep focus inside the dialog.
      const focusables = dialogRef.current?.querySelectorAll("a[href], button, input");
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-3 pt-[8vh] sm:pt-[12vh]" onKeyDown={onKeyDown}>
      <button type="button" aria-label="Close search" className="absolute inset-0 bg-ink/40 backdrop-blur-[1px]" onClick={onClose} tabIndex={-1} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search Little Lore"
        className="relative w-full max-w-2xl sketch-soft bg-paper shadow-ink-lg animate-rise"
      >
        <div className="flex items-center gap-3 border-b-2 border-dashed border-ink/30 px-4 py-3 sm:px-5">
          <Search className="h-5 w-5 shrink-0 text-brown" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Search a god, a hero, a creature…"
            aria-label="Search"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${results[active].type}-${results[active].id}` : undefined}
            className="min-w-0 flex-1 bg-transparent py-2 font-display text-xl italic outline-none placeholder:text-brown/70 sm:text-2xl"
          />
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full hover:bg-paper-deep" aria-label="Close search">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-2 py-3 sm:px-3">
          {error && <p className="px-3 py-6 text-brown">{error}</p>}
          {!error && !index && open && (
            <p className="flex items-center gap-2 px-3 py-6 text-brown">
              <Loader2 className="h-4 w-4 animate-spin" /> Opening the archive…
            </p>
          )}
          {index && !query.trim() && (
            <div className="px-3 py-3">
              <Label>Try</Label>
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="sketch-pill bg-paper-light px-3 py-1.5 font-hand text-xl hover:bg-mustard"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {index && query.trim() && results.length === 0 && (
            <p className="px-3 py-6 text-brown">
              Nothing in the archive for <em>“{query}”</em> yet. Stories are added chapter by chapter —{" "}
              <Link href="/explore" onClick={onClose} className="underline decoration-wavy decoration-terracotta">
                browse everything
              </Link>
              .
            </p>
          )}
          {results.length > 0 && (
            <ul id="search-results" role="listbox" aria-label="Results" className="space-y-1">
              {results.map((r, i) => (
                <li key={`${r.type}-${r.id}`} id={`sr-${r.type}-${r.id}`} role="option" aria-selected={i === active}>
                  <Link
                    href={r.href}
                    onClick={onClose}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2 transition ${i === active ? "bg-paper-deep" : ""}`}
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper-light">
                      <Illustration name={r.illustration} accent={r.accent} className="h-10 w-10" wobble={false} strokeWidth={4} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-lg font-semibold">{r.title}</span>
                      <span className="block truncate text-sm text-brown">{r.subtitle}</span>
                    </span>
                    <Label className="hidden sm:inline">{typeLabel[r.type]}</Label>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {query.trim() && (
          <div className="border-t-2 border-dashed border-ink/30 px-4 py-3 sm:px-5">
            <button
              type="button"
              onClick={() => go(`/explore?q=${encodeURIComponent(query.trim())}`)}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] hover:text-terracotta"
            >
              See all stories matching “{query.trim()}” <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
