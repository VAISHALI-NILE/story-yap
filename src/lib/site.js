export const site = {
  name: "Little Lore",
  tagline: "Big stories. Little chapters.",
  description:
    "Illustrated short stories from mythology, folklore, history and culture — Karna, Medusa, Loki, Amaterasu and more, in 3–7 minute chapters.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/collections", label: "Collections" },
  { href: "/characters", label: "Characters" },
];
