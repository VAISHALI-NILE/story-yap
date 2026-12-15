"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import SceneBackdrop, { darkScenes } from "./SceneBackdrop";
import { Medallion, poses } from "./Protagonist";

const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

// Scenes and poses that land with an impact: the whole stage shakes.
const impact = (beat) => beat.pose === "recoil" || beat.scene === "storm" || beat.scene === "arrows";

// Dust kicked up where the protagonist lands.
function DustBurst({ dark }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[6%] flex justify-center" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, i) => {
        const dir = i % 2 ? 1 : -1;
        const spread = 30 + ((i * 37) % 90);
        return (
          <motion.span
            key={i}
            className={`absolute h-2 w-2 rounded-full ${dark ? "bg-gold" : "bg-sepia"}`}
            variants={{
              hidden: { opacity: 0, x: 0, y: 0, scale: 0.4 },
              shown: {
                opacity: [0, 0.9, 0],
                x: dir * spread,
                y: [0, -20 - (i % 4) * 14, 6],
                scale: [0.4, 1.3, 0.6],
                transition: { duration: 1.2, delay: 1.35 + (i % 5) * 0.03, ease: "easeOut" },
              },
            }}
          />
        );
      })}
    </div>
  );
}

// The curtain-up moment at the start of each chapter: a full-width stage with
// an animated scene, parallax depth, a burst of light, and the story's
// protagonist stepping into it with one line. On wide screens the line also
// lives with the companion in the margin.
export default function ChapterTableau({ script, beat, index, onStage }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);
  const figY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["14%", "-14%"]);
  const numeralY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["30%", "-30%"]);

  if (!script || !beat) return null;
  const { protagonist, voice } = script;
  const pose = poses[beat.pose] ?? poses.stand;
  const dark = darkScenes.has(beat.scene);
  const left = index % 2 === 1;
  const words = (voice === "character" ? `“${beat.line}”` : beat.line ?? "").split(" ");

  return (
    <motion.figure
      ref={ref}
      className="relative left-1/2 mb-14 h-[62vh] max-h-[44rem] min-h-[26rem] sm:h-[68vh] w-screen -translate-x-1/2 overflow-hidden border-y border-gold bg-ink"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      onViewportEnter={() => onStage?.(index, true)}
      onViewportLeave={() => onStage?.(index, false)}
    >
      {/* the stage: shakes on impact */}
      <motion.div
        className="absolute inset-0"
        variants={{
          hidden: {},
          shown: impact(beat)
            ? { x: [0, -14, 12, -8, 6, -3, 0], y: [0, 6, -5, 3, -2, 0, 0], transition: { duration: 0.7, delay: 1.25 } }
            : {},
        }}
      >
        {/* painted scene, slower than the page */}
        <motion.div className="absolute -inset-y-[12%] inset-x-0" style={{ y: bgY }}>
          <motion.div
            className="h-full w-full"
            variants={{ hidden: { scale: 1.25, filter: "blur(8px)" }, shown: { scale: 1.05, filter: "blur(0px)", transition: { duration: 2.4, ease: [0.2, 0.7, 0.2, 1] } } }}
          >
            <SceneBackdrop scene={beat.scene} className="h-full w-full" />
          </motion.div>
        </motion.div>

        {/* chapter numeral, carved large behind the figure */}
        <motion.div
          className={`pointer-events-none absolute top-[8%] font-display text-[clamp(9rem,28vw,22rem)] font-bold italic leading-none ${left ? "right-[4%]" : "left-[4%]"} ${dark ? "text-gold/25" : "text-ink/15"}`}
          style={{ y: numeralY }}
          variants={{ hidden: { opacity: 0, scale: 1.6, filter: "blur(12px)" }, shown: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 1.6, delay: 0.9, ease: "easeOut" } } }}
          aria-hidden="true"
        >
          {roman[index] ?? index + 1}
        </motion.div>

        {/* the protagonist, nearer than the scene */}
        <motion.div
          className={`absolute bottom-[34%] top-[16%] z-[1] aspect-[4/5] sm:bottom-[10%] sm:top-[14%] ${left ? "left-[6%] sm:left-[10%]" : "right-[6%] sm:right-[10%]"}`}
          style={{ y: figY }}
        >
          {/* halo that blooms behind them */}
          <motion.div
            className="absolute -inset-[18%] rounded-full"
            style={{ background: "radial-gradient(closest-side, rgba(233,205,142,0.75), rgba(200,164,90,0.25) 55%, transparent 72%)" }}
            variants={{
              hidden: { opacity: 0, scale: 0.3 },
              shown: { opacity: [0, 1, beat.mood === "glow" ? 0.85 : 0.45], scale: [0.3, 1.25, 1], transition: { duration: 1.6, delay: 1.1, ease: "easeOut" } },
            }}
            aria-hidden="true"
          />
          <motion.div
            className="relative h-full w-full"
            style={{ transformPerspective: 900 }}
            variants={{ hidden: pose.hidden, shown: { ...pose.shown, transition: { ...pose.shown.transition, delay: 0.9 } } }}
          >
            <Medallion protagonist={protagonist} mood={beat.mood} sizes="(min-width: 640px) 22rem, 50vw" />
          </motion.div>
          <DustBurst dark={dark} />
        </motion.div>

        {/* vignette */}
        <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(13,11,10,0.55)_100%)]" aria-hidden="true" />
      </motion.div>

      {/* flash of light as the curtain opens */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-[4] bg-[radial-gradient(circle_at_center,#F9F5EB,#E9CD8E_40%,transparent_75%)]"
        variants={{ hidden: { opacity: 0 }, shown: { opacity: [0, 0.9, 0], transition: { duration: 1.2, delay: 0.55, times: [0, 0.25, 1] } } }}
        aria-hidden="true"
      />

      {/* curtains */}
      {[0, 1].map((side) => (
        <motion.div
          key={side}
          className={`absolute inset-y-0 z-[5] w-1/2 bg-oxblood ${side ? "right-0" : "left-0"}`}
          style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 38px)" }}
          variants={{ hidden: { x: 0 }, shown: { x: side ? "101%" : "-101%", transition: { duration: 1.3, delay: 0.25, ease: [0.7, 0, 0.3, 1] } } }}
          aria-hidden="true"
        >
          <div className={`absolute inset-y-0 w-1 bg-gold ${side ? "left-0" : "right-0"}`} />
        </motion.div>
      ))}

      {/* letterbox bars that open as the scene begins */}
      <motion.div className="absolute inset-x-0 top-0 z-[3] h-[9%] bg-ink" variants={{ hidden: { scaleY: 1.8 }, shown: { scaleY: 1, transition: { duration: 1.4, delay: 0.6 } } }} style={{ originY: 0 }} aria-hidden="true" />
      <motion.div className="absolute inset-x-0 bottom-0 z-[3] h-[9%] bg-ink" variants={{ hidden: { scaleY: 1.8 }, shown: { scaleY: 1, transition: { duration: 1.4, delay: 0.6 } } }} style={{ originY: 1 }} aria-hidden="true" />

      {beat.line && (
        <motion.figcaption
          className={`absolute bottom-[12%] z-[3] max-w-[min(34rem,78%)] ${left ? "right-[5%] text-right sm:right-[8%]" : "left-[5%] sm:left-[8%]"}`}
          variants={{ hidden: {}, shown: {} }}
        >
          <motion.span
            className="block bg-ink/55 px-4 py-3 backdrop-blur-[3px]"
            variants={{ hidden: { opacity: 0, y: 12 }, shown: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 1.9, staggerChildren: 0.07, delayChildren: 2.1 } } }}
          >
            <span className="block font-display text-xl font-semibold italic leading-snug text-paper-light sm:text-3xl">
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  className="inline-block whitespace-pre"
                  variants={{ hidden: { opacity: 0, y: 16, filter: "blur(6px)" }, shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5 } } }}
                >
                  {w}
                  {i < words.length - 1 ? " " : ""}
                </motion.span>
              ))}
            </span>
            <motion.span className="label mt-2 block text-gold" variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: 0.6 } } }}>
              {voice === "character" ? `${protagonist.name}, retold` : protagonist.name}
            </motion.span>
          </motion.span>
        </motion.figcaption>
      )}
    </motion.figure>
  );
}
