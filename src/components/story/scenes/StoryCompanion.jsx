"use client";
import { AnimatePresence, motion } from "motion/react";
import { Medallion } from "./Protagonist";

// The protagonist walks down the margin beside the text as you read: a gold
// thread marks the way, they react to each chapter, and they flip round like
// a coin when the chapter changes. They step out while a chapter's stage
// fills the screen. Wide screens only; on phones the tableaux and the
// avatar in the reading bar carry the same role.
export default function StoryCompanion({ script, current, percent, visible }) {
  if (!script) return null;
  const beat = script.chapters[current] ?? script.chapters[0];
  const { protagonist, voice } = script;
  const total = script.chapters.length;

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          key="companion"
          aria-label={`${protagonist.name} in this chapter`}
          className="fixed top-36 z-20 hidden w-52 xl:block"
          style={{ left: "max(1.5rem, calc(50vw - 39rem))" }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative flex gap-4">
            {/* the thread through the story */}
            <div className="relative w-3 shrink-0" aria-hidden="true">
              <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gold/50" />
              {script.chapters.map((_, i) => (
                <span
                  key={i}
                  className={`absolute left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-gold ${i <= current ? "bg-gold" : "bg-paper"}`}
                  style={{ top: `${(i / Math.max(1, total - 1)) * 100}%` }}
                />
              ))}
              <motion.span
                className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink bg-oxblood"
                animate={{ top: `${Math.min(100, Math.max(0, percent))}%` }}
                transition={{ type: "spring", stiffness: 60, damping: 18 }}
              />
            </div>

            <div className="min-w-0 flex-1 py-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, rotateY: -90, y: 10 }}
                  animate={{ opacity: 1, rotateY: 0, y: 0 }}
                  exit={{ opacity: 0, rotateY: 90 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  style={{ transformPerspective: 700 }}
                >
                  <Medallion protagonist={protagonist} mood={beat.mood} className="h-48 w-40" sizes="160px" />
                  <p className="label mt-4 text-oxblood">
                    {protagonist.name} · ch. {current + 1}
                  </p>
                  {beat.line && (
                    <p className="mt-2 font-display text-lg italic leading-snug text-ink">
                      {voice === "character" ? `“${beat.line}”` : beat.line}
                    </p>
                  )}
                  {voice === "character" && <p className="mt-2 font-gloss text-sm italic text-sepia">A retold aside, not a quotation.</p>}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
