"use client";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { Search, X, LayoutGrid, ListOrdered, SlidersHorizontal } from "lucide-react";
import StoryCard from "../cards/StoryCard";
import StoryCover from "../illustrations/StoryCover";
import Illustration, { accentColors } from "../illustrations/Illustration";
import { Label, Note } from "../ui/Label";
import { filterStories, sortOptions } from "@/lib/search";

const lengths = [
  { id: "quick", label: "Quick (≤ 3 min)" },
  { id: "deep", label: "Deep (5+ min)" },
];

export default function ExploreClient({ stories, cultures, topics }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const culture = params.get("culture") ?? "";
  const topic = params.get("topic") ?? "";
  const length = params.get("length") ?? "";
  const sort = params.get("sort") ?? "editorial";
  const urlQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const [view, setView] = useState("plates");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Keep the input in sync when the URL query changes (e.g. from search dialog).
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery);
  if (urlQuery !== lastUrlQuery) {
    setLastUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  const names = useMemo(() => Object.fromEntries(cultures.map((c) => [c.id, c.name])), [cultures]);
  const results = useMemo(
    () => filterStories(stories, { culture, topic, length, sort, q: query }, names),
    [stories, culture, topic, length, sort, query, names],
  );
  const countBy = (key, value) => stories.filter((s) => (key === "culture" ? s.culture === value : s.category === value || s.topics.includes(value))).length;

  const setParam = (key, value) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}${next.toString() ? `?${next}` : ""}`, { scroll: false });
  };
  const commitQuery = (q) => setParam("q", q.trim());
  const clearAll = () => {
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  const activeCulture = cultures.find((c) => c.id === culture);
  const activeTopic = topics.find((t) => t.id === topic);
  const hasFilters = culture || topic || length || query;

  return (
    <div>
      {/* Search */}
      <form
        role="search"
        className="relative mx-auto max-w-3xl"
        onSubmit={(e) => {
          e.preventDefault();
          commitQuery(query);
        }}
      >
        <label htmlFor="explore-search" className="sr-only">Search stories</label>
        <Search className="absolute left-2 top-1/2 h-6 w-6 -translate-y-1/2 text-brown" aria-hidden="true" />
        <input
          id="explore-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onBlur={() => query !== urlQuery && commitQuery(query)}
          placeholder="Try “trickster”, “Karna” or “moon”…"
          className="w-full border-b-[3px] border-ink bg-transparent py-4 pl-11 pr-12 font-display text-2xl italic outline-none placeholder:text-brown/60 focus:border-terracotta sm:text-3xl"
        />
        {query && (
          <button type="button" onClick={() => { setQuery(""); commitQuery(""); }} className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center" aria-label="Clear search">
            <X className="h-5 w-5" />
          </button>
        )}
      </form>

      {/* Cultures */}
      <section aria-labelledby="by-culture" className="mt-14">
        <div className="flex items-center justify-between gap-4">
          <h2 id="by-culture" className="label text-brown">Explore by culture</h2>
          <button type="button" onClick={() => setFiltersOpen((o) => !o)} aria-expanded={filtersOpen} aria-controls="topic-filters" className="flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] md:hidden">
            <SlidersHorizontal className="h-4 w-4" /> Topics & sort
          </button>
        </div>
        <ul className="no-scrollbar -mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0 lg:grid-cols-10" data-swipe-ignore>
          {cultures.map((c) => {
            const n = countBy("culture", c.id);
            const active = culture === c.id;
            return (
              <li key={c.id} className="w-24 shrink-0 snap-start md:w-auto">
                <button
                  type="button"
                  onClick={() => setParam("culture", active ? "" : c.id)}
                  aria-pressed={active}
                  className="group flex w-full flex-col items-center gap-2 text-center"
                >
                  <span
                    className={`relative grid h-20 w-20 place-items-center rounded-full border-2 border-ink transition ${active ? "shadow-[3px_4px_0_0_#A94E43] -translate-y-1" : "group-hover:-translate-y-1"} ${n ? "" : "opacity-55"}`}
                    style={{ backgroundColor: accentColors[c.accent] }}
                  >
                    <Illustration name={c.emblem} accent={c.accent === "mustard" ? "terracotta" : "mustard"} className="h-16 w-16" wobble={false} strokeWidth={4} />
                    {active && <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-paper"><X className="h-3 w-3" /></span>}
                  </span>
                  <span className={`text-sm leading-tight ${active ? "font-semibold text-terracotta" : ""}`}>{c.name}</span>
                  <span className="label text-[0.6rem] text-brown">{n ? `${n} ${n === 1 ? "story" : "stories"}` : "coming soon"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Topics + sort */}
      <section id="topic-filters" aria-label="Topics and sorting" className={`mt-8 border-y-2 border-dashed border-ink/30 py-5 ${filtersOpen ? "block" : "hidden"} md:block`}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="label text-brown">Explore by topic</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {topics.map((t) => {
                const active = topic === t.id;
                const n = countBy("topic", t.id);
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => setParam("topic", active ? "" : t.id)}
                      aria-pressed={active}
                      title={t.blurb}
                      className={`sketch-pill min-h-10 px-3.5 py-1.5 text-[0.95rem] transition ${active ? "bg-ink text-paper" : "bg-paper-light hover:bg-mustard"}`}
                    >
                      {t.name} <span className="font-mono text-xs opacity-60">{n}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <fieldset>
              <legend className="label text-brown">Length</legend>
              <div className="mt-2 flex gap-2">
                {lengths.map((l) => (
                  <button key={l.id} type="button" aria-pressed={length === l.id} onClick={() => setParam("length", length === l.id ? "" : l.id)} className={`sketch-pill min-h-10 px-3 py-1.5 text-sm ${length === l.id ? "bg-sage" : "bg-paper-light"}`}>
                    {l.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="flex flex-col">
              <span className="label text-brown">Sort</span>
              <select value={sort} onChange={(e) => setParam("sort", e.target.value === "editorial" ? "" : e.target.value)} className="mt-2 min-h-10 sketch-pill bg-paper-light px-3 py-1.5 text-sm">
                {sortOptions.map((o) => (
                  <option key={o.id} value={o.id}>{o.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Context for the active culture */}
      {activeCulture && (
        <div className="mt-10 grid gap-4 sketch-soft bg-paper-light p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:p-6">
          <span className="grid h-20 w-20 place-items-center rounded-full border-2 border-ink" style={{ backgroundColor: accentColors[activeCulture.accent] }}>
            <Illustration name={activeCulture.emblem} className="h-16 w-16" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-semibold">{activeCulture.label}</h2>
            <p className="mt-1 text-brown">{activeCulture.description}</p>
          </div>
        </div>
      )}

      {/* Results header */}
      <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
        <div aria-live="polite">
          <p className="font-display text-3xl font-semibold">
            {results.length} {results.length === 1 ? "story" : "stories"}
            {activeTopic && <span className="italic text-brown"> in {activeTopic.name.toLowerCase()}</span>}
            {query && <span className="italic text-brown"> matching “{query}”</span>}
          </p>
          {hasFilters && (
            <button type="button" onClick={clearAll} className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-terracotta underline decoration-dotted underline-offset-4">
              Clear all filters
            </button>
          )}
        </div>
        <div className="flex rounded-full border-2 border-ink bg-paper-light p-0.5" role="group" aria-label="View">
          {[
            ["plates", LayoutGrid, "Plates"],
            ["index", ListOrdered, "Index"],
          ].map(([v, Icon, label]) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`flex min-h-9 items-center gap-1.5 rounded-full px-3 font-mono text-[0.7rem] uppercase tracking-[0.1em] ${view === v ? "bg-ink text-paper" : ""}`}>
              <Icon className="h-4 w-4" aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-4 py-14 text-center">
          <Illustration name="scroll" className="h-40 w-40" />
          <p className="font-display text-2xl">This shelf is empty — for now.</p>
          <p className="max-w-md text-brown">
            {activeCulture && countBy("culture", activeCulture.id) === 0
              ? `Stories from ${activeCulture.name} are being researched with care. They'll arrive chapter by chapter.`
              : "Try a different word, or loosen a filter."}
          </p>
          <button type="button" onClick={clearAll} className="sketch-pill bg-mustard px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em]">
            Show every story
          </button>
        </div>
      ) : view === "plates" ? (
        <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((s, i) => (
            <li key={s.id} className={i % 3 === 1 ? "lg:mt-12" : ""}>
              <StoryCard story={s} cultureName={names[s.culture]} tilt={[-1, 0.8, -0.4, 1.2, -0.9, 0.5][i % 6]} />
            </li>
          ))}
        </ul>
      ) : (
        <ol className="mt-8 divide-y-2 divide-dashed divide-ink/25 border-y-2 border-ink">
          {results.map((s, i) => (
            <li key={s.id}>
              <Link href={`/stories/${s.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[3rem_auto_1fr_auto_auto] sm:gap-6">
                <span className="hidden font-mono text-sm text-terracotta sm:block">{String(i + 1).padStart(2, "0")}</span>
                <StoryCover cover={s.cover} className="h-14 w-14" />
                <span className="min-w-0">
                  <span className="block font-display text-xl font-semibold leading-tight group-hover:text-terracotta">{s.title}</span>
                  <span className="block truncate text-brown">{s.subtitle}</span>
                </span>
                <span className="label hidden text-brown sm:block">{names[s.culture]}</span>
                <span className="font-hand text-xl text-terracotta">{s.readingTime} min</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
      {results.length > 0 && <Note className="mt-10 block text-center text-xl" tilt={-1}>more stories are being drawn right now ✎</Note>}
      <Label className="sr-only">End of results</Label>
    </div>
  );
}
