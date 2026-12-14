// Inline markup for story text:
//   [[term|note]]   → interactive annotation (tap to read the note)
//   *text*          → emphasis (titles of works, foreign words)
// Paragraphs are separated by a blank line.

const TOKEN = /\[\[([^|\]]+)\|([^\]]+)\]\]|\*([^*]+)\*/g;

export function parseInline(text = "") {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push({ type: "text", value: text.slice(last, m.index) });
    if (m[1]) out.push({ type: "annotation", term: m[1].trim(), note: m[2].trim() });
    else out.push({ type: "em", value: m[3] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ type: "text", value: text.slice(last) });
  return out;
}

export function paragraphs(text = "") {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

// Plain text (annotations reduced to their term) — for metadata/search.
export function plainText(text = "") {
  return parseInline(text)
    .map((t) => (t.type === "annotation" ? t.term : t.value))
    .join("");
}
