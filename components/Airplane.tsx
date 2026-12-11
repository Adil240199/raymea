"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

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
