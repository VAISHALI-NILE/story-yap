// Pure search / filter / sort helpers. Shared by server pages, the API and
// client components, so they must not import anything server-only.

export function normalize(text = "") {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ø/g, "o")
    .replace(/æ/g, "ae")
    .replace(/þ/g, "th")
    .replace(/ð/g, "d")
    .replace(/[“”"'’]/g, "")
    .trim();
}

function tokens(q) {
  return normalize(q).split(/\s+/).filter(Boolean);
}

// Score a document (weighted fields) against a query. 0 = no match.
export function scoreDocument(fields, query) {
  const terms = tokens(query);
  if (!terms.length) return 1;
  let total = 0;
  for (const term of terms) {
    let best = 0;
    for (const [text, weight] of fields) {
      const n = normalize(text);
      if (!n) continue;
      if (n === term) best = Math.max(best, weight * 3);
      else if (n.split(/\W+/).some((w) => w.startsWith(term))) best = Math.max(best, weight * 2);
      else if (n.includes(term)) best = Math.max(best, weight);
    }
    if (best === 0) return 0; // every term must match somewhere
    total += best;
  }
  return total;
}

export function storyFields(s, cultureName = "") {
  return [
    [s.title, 5],
    [s.subtitle, 2],
    [(s.tags ?? []).join(" "), 3],
    [s.hook, 1],
    [cultureName, 2],
    [s.category, 1],
    [(s.topics ?? []).join(" "), 1],
    [(s.characters ?? []).join(" "), 3],
  ];
}

export const sortOptions = [
  { id: "editorial", label: "Editor's order" },
  { id: "newest", label: "Newest first" },
  { id: "shortest", label: "Shortest read" },
  { id: "longest", label: "Longest read" },
  { id: "az", label: "A → Z" },
];

/**
 * Filter + sort story cards.
 * @param {Array} cards  story cards (see toStoryCard)
 * @param {{culture?:string, topic?:string, q?:string, sort?:string, length?:string}} opts
 * @param {Record<string,string>} cultureNames  id → display name, for search
 */
export function filterStories(cards, opts = {}, cultureNames = {}) {
  const { culture, topic, q, sort = "editorial", length } = opts;
  let out = cards.map((c, i) => ({ c, i, score: 1 }));
  if (culture) out = out.filter(({ c }) => c.culture === culture);
  if (topic) out = out.filter(({ c }) => c.category === topic || (c.topics ?? []).includes(topic));
  if (length === "quick") out = out.filter(({ c }) => c.readingTime <= 3);
  if (length === "deep") out = out.filter(({ c }) => c.readingTime >= 5);
  if (q && q.trim()) {
    out = out
      .map((x) => ({ ...x, score: scoreDocument(storyFields(x.c, cultureNames[x.c.culture]), q) }))
      .filter((x) => x.score > 0);
  }
  const sorters = {
    editorial: (a, b) => (q ? b.score - a.score : 0) || a.i - b.i,
    newest: (a, b) => String(b.c.publishedAt).localeCompare(String(a.c.publishedAt)),
    shortest: (a, b) => a.c.readingTime - b.c.readingTime || a.i - b.i,
    longest: (a, b) => b.c.readingTime - a.c.readingTime || a.i - b.i,
    az: (a, b) => a.c.title.localeCompare(b.c.title),
  };
  out.sort(sorters[sort] ?? sorters.editorial);
  return out.map((x) => x.c);
}

/**
 * Search across stories, characters and collections.
 * Returns [{ type, id, title, subtitle, href, illustration, accent, score }]
 */
export function searchEverything({ stories = [], characters = [], collections = [] }, query, cultureNames = {}, limit = 12) {
  if (!query || !query.trim()) return [];
  const results = [];
  for (const s of stories) {
    const score = scoreDocument(storyFields(s, cultureNames[s.culture]), query);
    if (score) results.push({ type: "story", id: s.id, title: s.title, subtitle: `${cultureNames[s.culture] ?? s.culture} · ${s.readingTime} min`, href: `/stories/${s.slug}`, illustration: s.cover?.illustration, accent: s.cover?.accent, score: score + 1 });
  }
  for (const c of characters) {
    const score = scoreDocument(
      [
        [c.name, 6],
        [(c.altNames ?? []).join(" "), 4],
        [c.role, 2],
        [c.epithet, 1],
        [cultureNames[c.culture], 1],
      ],
      query,
    );
    if (score) results.push({ type: "character", id: c.id, title: c.name, subtitle: c.role, href: `/characters/${c.id}`, illustration: c.illustration, accent: c.accent, score });
  }
  for (const col of collections) {
    const score = scoreDocument([[col.title, 4], [col.description, 1]], query);
    if (score) results.push({ type: "collection", id: col.id, title: col.title, subtitle: `${col.storyIds.length} stories`, href: `/collections/${col.slug}`, illustration: col.illustration, accent: col.accent, score });
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
