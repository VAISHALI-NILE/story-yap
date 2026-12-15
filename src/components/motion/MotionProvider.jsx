"use client";
import { MotionConfig } from "motion/react";

// One place for motion settings: readers who ask their system for reduced
// motion get fades only, with no movement.
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
