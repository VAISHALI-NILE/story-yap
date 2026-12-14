"use client";
import { motion } from "motion/react";
import SceneBackdrop, { darkScenes } from "./SceneBackdrop";
import { Medallion, poses } from "./Protagonist";

// The curtain-up moment at the start of each chapter: an animated scene with
// the story's protagonist stepping into it, and one line from them. On wide
// screens the line lives with the companion in the margin instead.
export default function ChapterTableau({ script, beat, index }) {
  if (!script || !beat) return null;
  const { protagonist, voice } = script;
  const pose = poses[beat.pose] ?? poses.stand;
  const dark = darkScenes.has(beat.scene);
  const left = index % 2 === 1;

  return (
    <motion.figure
      className="frame relative mx-auto mb-10 aspect-[4/3.2] w-full max-w-3xl overflow-hidden bg-ink shadow-mount-lg sm:aspect-[16/7]"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
    >
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: { scale: 1.08, opacity: 0.4 }, shown: { scale: 1, opacity: 1, transition: { duration: 1.6, ease: "easeOut" } } }}
      >
        <SceneBackdrop scene={beat.scene} className="h-full w-full" />
      </motion.div>

      {/* curtains */}
      <motion.div className="absolute inset-y-0 left-0 z-[2] w-1/2 bg-oxblood" variants={{ hidden: { x: 0 }, shown: { x: "-101%", transition: { duration: 1.1, ease: [0.7, 0, 0.3, 1] } } }} aria-hidden="true">
        <div className="absolute inset-y-0 right-2 w-px bg-gold" />
      </motion.div>
      <motion.div className="absolute inset-y-0 right-0 z-[2] w-1/2 bg-oxblood" variants={{ hidden: { x: 0 }, shown: { x: "101%", transition: { duration: 1.1, ease: [0.7, 0, 0.3, 1] } } }} aria-hidden="true">
        <div className="absolute inset-y-0 left-2 w-px bg-gold" />
      </motion.div>

      <motion.div
        className={`absolute bottom-[16%] top-[12%] z-[1] aspect-[4/5] sm:bottom-[10%] ${left ? "left-[6%]" : "right-[6%]"}`}
        variants={{ hidden: pose.hidden, shown: { ...pose.shown, transition: { ...pose.shown.transition, delay: 0.7 } } }}
        style={{ transformPerspective: 800 }}
      >
        <Medallion protagonist={protagonist} mood={beat.mood} sizes="(min-width: 640px) 16rem, 40vw" />
      </motion.div>

      {beat.line && (
        <motion.figcaption
          className={`absolute bottom-3 z-[3] max-w-[70%] px-3 py-2 backdrop-blur-[2px] sm:bottom-6 sm:max-w-[52%] xl:hidden ${dark ? "bg-ink/60" : "bg-paper-light/85"} ${left ? "right-3 text-right sm:right-6" : "left-3 sm:left-6"}`}
          variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0, transition: { delay: 1.8, duration: 0.8 } } }}
        >
          <span className={`block font-display text-base font-semibold italic leading-snug sm:text-2xl ${dark ? "text-paper-light" : "text-ink"}`}>
            {voice === "character" ? `“${beat.line}”` : beat.line}
          </span>
          <span className={`label mt-1 block ${dark ? "text-gold" : "text-oxblood"}`}>
            {voice === "character" ? `${protagonist.name}, retold` : protagonist.name}
          </span>
        </motion.figcaption>
      )}
    </motion.figure>
  );
}
