"use client";
import { motion } from "motion/react";

// Each page eases in, like turning to a new room of the gallery.
export default function Template({ children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
