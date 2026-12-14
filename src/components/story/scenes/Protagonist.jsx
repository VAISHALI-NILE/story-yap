"use client";
import { motion } from "motion/react";
import Illustration, { accentColors } from "../../illustrations/Illustration";

// How the protagonist enters a chapter tableau.
export const poses = {
  rise: { hidden: { y: 80, opacity: 0, scale: 0.9 }, shown: { y: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 60, damping: 14 } } },
  drift: { hidden: { x: -120, opacity: 0, rotate: -6 }, shown: { x: 0, opacity: 1, rotate: 0, transition: { duration: 1.8, ease: [0.2, 0.7, 0.2, 1] } } },
  stand: { hidden: { x: 140, opacity: 0 }, shown: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 90, damping: 15 } } },
  recoil: {
    hidden: { x: 40, opacity: 0 },
    shown: { x: [40, 0, -18, 12, -6, 0], opacity: 1, transition: { duration: 1.1, times: [0, 0.35, 0.5, 0.65, 0.8, 1] } },
  },
  bow: { hidden: { y: -30, opacity: 0, rotate: 0 }, shown: { y: 16, opacity: 1, rotate: -5, transition: { duration: 1.8, ease: "easeOut" } } },
  turn: { hidden: { rotateY: 90, opacity: 0 }, shown: { rotateY: 0, opacity: 1, transition: { duration: 1, ease: "easeOut" } } },
  hide: { hidden: { opacity: 0, x: -30 }, shown: { opacity: [0, 0.35, 0.35, 1], x: [-30, -20, -20, 0], transition: { duration: 2.6, times: [0, 0.3, 0.7, 1] } } },
  watch: { hidden: { opacity: 0, scale: 0.75, y: 20 }, shown: { opacity: 1, scale: 0.9, y: 0, transition: { duration: 1.6, ease: "easeOut" } } },
};

// How they react while you read: a slow idle loop.
export const moods = {
  calm: { animate: { scale: [1, 1.025, 1] }, transition: { duration: 5, repeat: Infinity, ease: "easeInOut" } },
  glow: {
    animate: { filter: ["drop-shadow(0 0 0px #C8A45A)", "drop-shadow(0 0 18px #E9CD8E)", "drop-shadow(0 0 0px #C8A45A)"] },
    transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
  },
  tense: { animate: { x: [0, -2, 2, -1, 0, 0, 0] }, transition: { duration: 2.4, repeat: Infinity, times: [0, 0.04, 0.08, 0.12, 0.16, 0.5, 1] } },
  sorrow: { animate: { y: [0, 4, 0], filter: ["saturate(0.85)", "saturate(0.55)", "saturate(0.85)"] }, transition: { duration: 6, repeat: Infinity, ease: "easeInOut" } },
  wonder: { animate: { y: [0, -8, 0] }, transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } },
  sly: { animate: { rotate: [0, -4, 0, 3, 0] }, transition: { duration: 5, repeat: Infinity, ease: "easeInOut" } },
};

// The protagonist in an arched niche, as in the gallery portraits.
export function Medallion({ protagonist, mood = "calm", className = "", sizes = "200px", title }) {
  const m = moods[mood] ?? moods.calm;
  return (
    <motion.div animate={m.animate} transition={m.transition} className={`relative ${className}`}>
      <div
        className="niche relative h-full w-full overflow-hidden shadow-mount-lg"
        style={{ backgroundColor: accentColors[protagonist.accent] ?? accentColors.gold }}
      >
        <div className="absolute inset-0 hatch opacity-25" aria-hidden="true" />
        <Illustration
          name={protagonist.illustration}
          accent={protagonist.accent === "gold" ? "oxblood" : "gold"}
          title={title}
          plate
          sizes={sizes}
          className="relative h-full w-full pt-[12%]"
        />
      </div>
    </motion.div>
  );
}
