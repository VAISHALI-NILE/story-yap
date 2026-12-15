// Small uppercase editorial label (categories, metadata, kickers).
const tones = {
  ink: "text-ink",
  sepia: "text-sepia",
  oxblood: "text-oxblood",
  paper: "text-paper",
};

export function Label({ as: Tag = "span", tone = "sepia", className = "", children }) {
  return <Tag className={`label ${tones[tone] ?? tone} ${className}`}>{children}</Tag>;
}

// A catalogue tag, like the small printed labels on a museum mount.
const stampColors = {
  gold: "bg-gold",
  verdigris: "bg-verdigris",
  oxblood: "bg-oxblood text-paper",
  lapis: "bg-lapis-pale",
  paper: "bg-paper-light",
  ink: "bg-ink text-paper",
};

export function Stamp({ color = "paper", className = "", children }) {
  return (
    <span
      className={`label inline-flex items-center gap-1.5 border-[1.5px] border-ink px-2.5 py-1 ${stampColors[color] ?? color} ${className}`}
    >
      {children}
    </span>
  );
}

// Marginal gloss: an italic note in the margin, as a scribe would add.
export function Note({ className = "", children, as: Tag = "span" }) {
  return (
    <Tag className={`font-gloss italic text-lg leading-snug text-oxblood inline-block ${className}`}>
      {children}
    </Tag>
  );
}
