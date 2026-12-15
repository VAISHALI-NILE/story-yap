"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Rows3, GalleryHorizontal, List, X, Bookmark, BookmarkCheck } from "lucide-react";
import BlockRenderer from "./blocks/BlockRenderer";
import { Label, Note } from "../ui/Label";
import { Asterisk } from "../doodles/Doodles";
import { useLibrary, recordVisit, recordProgress, toggleSavedStory, isSaved } from "@/lib/library-store";
import { motion, useInView } from "motion/react";
import { getSceneScript } from "@/content/scenes";
import ChapterTableau from "./scenes/ChapterTableau";
import StoryCompanion from "./scenes/StoryCompanion";
import { Medallion } from "./scenes/Protagonist";

const pad = (n) => String(n).padStart(2, "0");

function ChapterHeading({ chapter, index, total, titleId }) {
  const words = chapter.title.split(" ");
  return (
    <motion.header
      className="mx-auto mb-10 max-w-3xl text-center"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.08 } } }}
    >
      <motion.p className="flex items-center justify-center gap-3" variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 } }}>
        <motion.span className="h-px w-10 origin-right bg-gold" variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.8 } } }} aria-hidden="true" />
        <Label tone="oxblood">
          Chapter {pad(index + 1)} <span className="text-sepia">/ {pad(total)}</span>
        </Label>
        <motion.span className="h-px w-10 origin-left bg-gold" variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.8 } } }} aria-hidden="true" />
      </motion.p>
      <h2 id={titleId} className="mt-3 font-display text-[clamp(2rem,5.5vw,3.6rem)] font-semibold leading-[1.02]">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="inline-block whitespace-pre"
            variants={{ hidden: { opacity: 0, y: 28, filter: "blur(8px)" }, shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } } }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </h2>
      {chapter.kicker && (
        <motion.div variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: 0.8, delay: 0.3 } } }}>
          <Note className="mt-3 text-2xl">{chapter.kicker}</Note>
        </motion.div>
      )}
    </motion.header>
  );
}

/**
 * StoryReader — renders chapters in one of two modes:
 *  - scroll:   every chapter on one page, progress follows scroll
 *  - chapters: one chapter at a time; swipe / arrow keys / buttons to move
 * `intro` and `ending` are server-rendered slots placed around the chapters.
 */
export default function StoryReader({ story, context, intro, ending }) {
  const total = story.chapters.length;
  const [mode, setMode] = useState(story.defaultMode === "chapters" ? "chapters" : "scroll");
  const [current, setCurrent] = useState(0);
  const [percent, setPercent] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const articleRef = useRef(null);
  const touch = useRef(null);
  const lib = useLibrary();
  const saved = isSaved(lib, story.id);
  const script = getSceneScript(story.slug);
  const reading = useInView(articleRef, { margin: "-35% 0px -35% 0px" });
  // While a chapter's stage fills the screen, the companion steps into it.
  const [onStageSet, setOnStageSet] = useState(() => new Set());
  const onStage = useCallback((i, inView) => {
    setOnStageSet((prev) => {
      if (prev.has(i) === inView) return prev;
      const next = new Set(prev);
      if (inView) next.add(i);
      else next.delete(i);
      return next;
    });
  }, []);

  // Remember the visit, and honour ?chapter=N deep links.
  useEffect(() => {
    recordVisit(story.id);
    const n = Number(new URLSearchParams(window.location.search).get("chapter"));
    if (n >= 1 && n <= total) {
      const raf = requestAnimationFrame(() => {
        setCurrent(n - 1);
        requestAnimationFrame(() => document.getElementById(`chapter-${n}`)?.scrollIntoView({ block: "start" }));
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [story.id, total]);

  // Track progress + current chapter from scroll position.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = articleRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const within = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - rect.top) / rect.height));
        if (mode === "scroll") {
          setPercent(within * 100);
          let idx = 0;
          for (let i = 0; i < total; i++) {
            const top = document.getElementById(`chapter-${i + 1}`)?.getBoundingClientRect().top ?? Infinity;
            if (top < window.innerHeight * 0.4) idx = i;
          }
          setCurrent(idx);
        } else {
          setPercent(((current + within) / total) * 100);
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mode, current, total]);

  // Persist progress (throttled by chapter / 10% steps).
  const savedStep = useRef(-1);
  useEffect(() => {
    const step = current * 100 + Math.floor(percent / 10);
    if (step === savedStep.current || percent < 2) return;
    savedStep.current = step;
    recordProgress(story.id, current, percent);
  }, [current, percent, story.id]);

  const goTo = useCallback(
    (i, focus = true) => {
      const next = Math.max(0, Math.min(total - 1, i));
      setCurrent(next);
      setTocOpen(false);
      const url = new URL(window.location.href);
      url.searchParams.set("chapter", String(next + 1));
      window.history.replaceState(null, "", url);
      requestAnimationFrame(() => {
        const target = document.getElementById(`chapter-${next + 1}`);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
        if (focus) target?.focus({ preventScroll: true });
      });
    },
    [total],
  );

  // Arrow keys move between chapters in chapter mode.
  useEffect(() => {
    if (mode !== "chapters") return;
    const onKey = (e) => {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight") goTo(current + 1);
      if (e.key === "ArrowLeft") goTo(current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, current, goTo]);

  const onTouchStart = (e) => {
    if (mode !== "chapters" || e.target.closest("[data-swipe-ignore], button, a")) return;
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) goTo(current + (dx < 0 ? 1 : -1));
  };

  const switchMode = (m) => {
    setMode(m);
    if (m === "chapters") goTo(current, false);
  };

  const chaptersToShow = mode === "scroll" ? story.chapters.map((c, i) => [c, i]) : [[story.chapters[current], current]];
  const atEnd = mode === "scroll" || current === total - 1;

  return (
    <>
      {/* Sticky reading bar */}
      <div className="sticky top-0 z-30 border-b border-ink bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-3 sm:gap-4 sm:px-6">
          <button
            type="button"
            onClick={() => setTocOpen((o) => !o)}
            aria-expanded={tocOpen}
            aria-controls="story-toc"
            className="flex min-h-11 min-w-0 flex-1 items-center gap-2 text-left"
          >
            {script ? (
              <Medallion protagonist={script.protagonist} mood={script.chapters[current]?.mood} className="h-10 w-8 shrink-0" sizes="32px" />
            ) : (
              <List className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <span className="min-w-0">
              <span className="label block text-oxblood">
                Ch. {current + 1}/{total}
              </span>
              <span className="block truncate font-display text-[0.98rem] font-semibold leading-tight sm:text-lg">{story.chapters[current]?.title}</span>
            </span>
          </button>
          <div className="flex shrink-0 items-center border border-ink bg-paper-light p-0.5" role="group" aria-label="Reading mode">
            {[
              ["scroll", Rows3, "Scroll"],
              ["chapters", GalleryHorizontal, "Chapters"],
            ].map(([m, Icon, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                aria-pressed={mode === m}
                className={`flex min-h-9 items-center gap-1.5 px-2.5 font-caps text-[0.68rem] uppercase tracking-[0.1em] sm:px-3 ${mode === m ? "bg-ink text-paper" : "text-ink"}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{label}</span>
                <span className="sr-only sm:hidden">{label} mode</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => toggleSavedStory(story.id)}
            aria-pressed={saved}
            aria-label={saved ? "Remove from library" : "Save to library"}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink bg-paper-light hover:bg-gold"
          >
            {saved ? <BookmarkCheck className="h-5 w-5 text-oxblood" /> : <Bookmark className="h-5 w-5" />}
          </button>
        </div>
        <div
          className="h-1.5 w-full bg-paper-deep"
          role="progressbar"
          aria-label="Reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(percent)}
        >
          <div className="h-full bg-oxblood transition-[width] duration-150" style={{ width: `${percent}%` }} />
        </div>
        {tocOpen && (
          <nav id="story-toc" aria-label="Chapters" className="absolute inset-x-0 top-full border-b border-ink bg-paper shadow-mount-sm animate-rise">
            <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <Label>Contents</Label>
                <button type="button" onClick={() => setTocOpen(false)} className="grid h-10 w-10 place-items-center" aria-label="Close contents">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ol className="mt-2 grid gap-1 sm:grid-cols-2">
                {story.chapters.map((c, i) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={i === current ? "step" : undefined}
                      className={`flex w-full items-baseline gap-3 px-3 py-2 text-left hover:bg-paper-deep ${i === current ? "bg-gold/40" : ""}`}
                    >
                      <span className="font-caps text-xs text-oxblood">{pad(i + 1)}</span>
                      <span className="font-display text-lg">{c.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}
      </div>

      {intro}

      <StoryCompanion script={script} current={current} percent={percent} visible={reading && onStageSet.size === 0} />

      <article ref={articleRef} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-label={story.title} className="px-4 sm:px-6">
        {chaptersToShow.map(([chapter, i]) => (
          <motion.section
            key={chapter.id}
            initial={mode === "chapters" ? { opacity: 0, y: 24 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            id={`chapter-${i + 1}`}
            tabIndex={-1}
            aria-labelledby={`chapter-${i + 1}-title`}
            className="scroll-mt-24 pt-16 outline-none sm:pt-20"
          >
            <ChapterTableau script={script} beat={script?.chapters[i]} index={i} onStage={onStage} />
            <ChapterHeading chapter={chapter} index={i} total={total} titleId={`chapter-${i + 1}-title`} />
            <BlockRenderer blocks={chapter.blocks} context={context} />
            {mode === "scroll" && i < total - 1 && (
              <div className="mt-16 flex justify-center gap-4 text-oxblood" aria-hidden="true">
                <Asterisk className="h-4 w-4" />
                <Asterisk className="h-5 w-5 text-gold" />
                <Asterisk className="h-4 w-4" />
              </div>
            )}
          </motion.section>
        ))}

        {mode === "chapters" && (
          <nav aria-label="Chapter navigation" className="mx-auto mt-16 flex max-w-3xl items-stretch justify-between gap-3">
            {current > 0 ? (
              <button type="button" onClick={() => goTo(current - 1)} className="group flex min-h-14 flex-1 items-center gap-3 frame bg-paper-light px-4 py-3 text-left shadow-mount-sm hover:-translate-y-0.5">
                <ArrowLeft className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-1" />
                <span className="min-w-0">
                  <span className="label block text-sepia">Previous</span>
                  <span className="block truncate font-display text-lg">{story.chapters[current - 1].title}</span>
                </span>
              </button>
            ) : (
              <span className="flex-1" />
            )}
            {current < total - 1 && (
              <button type="button" onClick={() => goTo(current + 1)} className="group flex min-h-14 flex-1 items-center justify-end gap-3 frame bg-gold px-4 py-3 text-right shadow-mount-sm hover:-translate-y-0.5">
                <span className="min-w-0">
                  <span className="label block text-ink/70">Next chapter</span>
                  <span className="block truncate font-display text-lg">{story.chapters[current + 1].title}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </nav>
        )}
        {mode === "chapters" && (
          <p className="mt-4 text-center font-gloss text-lg text-sepia md:hidden">swipe ← → to turn the page</p>
        )}
      </article>

      {atEnd ? (
        ending
      ) : (
        <p className="mx-auto mt-10 max-w-3xl px-4 text-center text-sepia">
          <Link href={`?chapter=${total}`} onClick={(e) => { e.preventDefault(); goTo(total - 1); }} className="underline decoration-dotted underline-offset-4">
            Skip to the last chapter
          </Link>
        </p>
      )}
    </>
  );
}
