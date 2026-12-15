"use client";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

// The gallery wall tilts in depth toward the pointer, and gold dust drifts
// through the light. Children are the hung plates.
export default function HeroWall({ children, className = "", label }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);

  function onMove(e) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div className={className} onPointerMove={onMove} onPointerLeave={() => { mx.set(0); my.set(0); }} style={{ perspective: 1200 }} role="group" aria-label={label}>
      <motion.div className="relative h-full w-full" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
      <div className="pointer-events-none absolute -inset-10" aria-hidden="true">
        {Array.from({ length: 22 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-gold"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, width: 2 + (i % 4), height: 2 + (i % 4) }}
            animate={{ y: [0, -40 - (i % 5) * 12, 0], x: [0, (i % 2 ? 1 : -1) * 18, 0], opacity: [0, 0.9, 0] }}
            transition={{ duration: 6 + (i % 6), repeat: Infinity, delay: (i % 7) * 0.8, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
}
