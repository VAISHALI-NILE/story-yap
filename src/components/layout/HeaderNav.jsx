"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, BookMarked, Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { useLibrary } from "@/lib/library-store";
import SearchDialog from "./SearchDialog";
import { Star } from "../doodles/Doodles";

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function HeaderNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const lib = useLibrary();
  const savedCount = lib.savedStories.length + lib.bookmarkedCharacters.length;

  // Close the mobile menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  // "/" or Ctrl/Cmd+K opens search from anywhere.
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName) || e.target?.isContentEditable;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const iconBtn =
    "relative grid h-11 w-11 place-items-center rounded-full border-2 border-transparent text-ink transition hover:border-ink hover:bg-paper-light";

  return (
    <>
      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex items-center gap-1 lg:gap-3">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3 py-2 font-mono text-[0.78rem] uppercase tracking-[0.14em] transition-colors hover:text-terracotta ${active ? "text-terracotta" : "text-ink"}`}
                >
                  {item.label}
                  {active && (
                    <svg className="absolute bottom-0 left-2 right-2 h-2 w-[calc(100%-1rem)] text-terracotta" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M2 5 C25 2 50 7 98 3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-1">
        <button type="button" className={iconBtn} onClick={() => setSearchOpen(true)} aria-label="Search stories and characters (press /)">
          <Search className="h-5 w-5" strokeWidth={2.2} />
        </button>
        <Link href="/library" className={iconBtn} aria-label={`My library${savedCount ? `, ${savedCount} saved` : ""}`}>
          <BookMarked className="h-5 w-5" strokeWidth={2.2} />
          {savedCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full border-2 border-ink bg-mustard px-1 font-mono text-[0.62rem] font-medium">
              {savedCount}
            </span>
          )}
        </Link>
        <button
          type="button"
          className={`${iconBtn} md:hidden`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[4.25rem] z-50 overflow-y-auto bg-paper md:hidden animate-rise">
          <nav aria-label="Mobile" className="px-6 py-8">
            <ul className="space-y-2">
              {[...nav, { href: "/library", label: "My Library" }].map((item, i) => (
                <li key={item.href} className="border-b-2 border-dashed border-ink/25">
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="flex items-baseline justify-between py-4 font-display text-4xl font-semibold italic"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs not-italic text-brown">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              className="mt-8 flex w-full items-center gap-3 sketch bg-paper-light px-4 py-4 text-left text-lg text-brown"
            >
              <Search className="h-5 w-5" /> Search Medusa, Loki, Ragnarök…
            </button>
            <p className="mt-10 flex items-center gap-2 font-hand text-2xl text-terracotta">
              <Star className="h-6 w-6 text-mustard" filled /> Big stories. Little chapters.
            </p>
          </nav>
        </div>
      )}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
