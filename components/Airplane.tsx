"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Small airplane SVG that flies across its container as the visitor scrolls. */
export function AirplaneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M2 34 L56 14 L46 34 L56 36 L58 40 L44 40 L34 58 L30 58 L36 40 L14 40 L8 46 L4 46 L8 40 L2 38 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ScrollAirplane({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-8%", "108%"]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], ["18px", "-14px", "10px"]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-4, 2, -2]);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none relative h-0 ${className}`}>
      <motion.div style={{ x, y, rotate }} className="absolute left-0 top-0 w-10 text-deepaccent sm:w-12">
        <AirplaneIcon className="h-auto w-full drop-shadow-sm" />
      </motion.div>
    </div>
  );
}

/**
 * Page-wide flight: one plane flies along a visible curved dashed path
 * across the whole page as the visitor scrolls (fixed layer, scroll progress).
 * Hidden entirely under prefers-reduced-motion.
 */
export function PageAirplane() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0, 1], ["-12vw", "112vw"]);
  const y = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ["14vh", "34vh", "10vh", "30vh", "16vh"]);
  const rotate = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [10, -8, 12, -10, 6]);
  const opacity = useTransform(scrollYProgress, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

  if (reduce) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-25"
      >
        <path
          d="M -5 14 C 22 34, 38 6, 58 22 S 88 38, 105 12"
          fill="none"
          stroke="#8E2A44"
          strokeWidth="0.35"
          strokeDasharray="2 2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <motion.div style={{ x, y, rotate, opacity }} className="absolute left-0 top-0 w-9 text-deepaccent sm:w-11">
        <AirplaneIcon className="h-auto w-full drop-shadow-md" />
      </motion.div>
    </div>
  );
}
