// Small uppercase editorial label (categories, metadata, kickers).
const tones = {
  ink: "text-ink",
  brown: "text-brown",
  terracotta: "text-terracotta",
  paper: "text-paper",
};

export function Label({ as: Tag = "span", tone = "brown", className = "", children }) {
  return <Tag className={`label ${tones[tone] ?? tone} ${className}`}>{children}</Tag>;
}

// A stamped tag, like a rubber stamp on a scrapbook page.
const stampColors = {
  mustard: "bg-mustard",
  sage: "bg-sage",
  terracotta: "bg-terracotta text-paper",
  dusk: "bg-dusk",
  paper: "bg-paper-light",
  ink: "bg-ink text-paper",
};

export function Stamp({ color = "paper", className = "", children }) {
  return (
    <span
      className={`label inline-flex items-center gap-1.5 border-[1.5px] border-ink px-2.5 py-1 rounded-[10px_4px_12px_5px/5px_12px_4px_10px] ${stampColors[color] ?? color} ${className}`}
    >
      {children}
    </span>
  );
}

// Handwritten note, optionally with a tilt.
export function Note({ className = "", tilt = -3, children, as: Tag = "span" }) {
  return (
    <Tag className={`font-hand text-xl leading-tight text-terracotta inline-block ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      {children}
    </Tag>
  );
}
