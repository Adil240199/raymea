"use client";
import { motion } from "framer-motion";

/**
 * Dotted world-map artwork with an animated flight path.
 * The map image is decorative texture; the two labelled pins and the
 * animated path are the factual layer: Kazakhstan → Hungary only.
 */
export default function FlightMap() {
  return (
    <figure className="relative overflow-hidden rounded-3xl border border-rose/60 bg-palerose shadow-[0_20px_50px_rgba(184,92,112,0.12)]">
      <img
        src="/aray_brochure/world-map.webp"
        alt="Dotted world map in soft rose tones"
        loading="lazy"
        width={1400}
        height={933}
        className="h-auto w-full"
      />
      <svg
        viewBox="0 0 1400 933"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Flight path from Kazakhstan to Hungary"
      >
        {/* Kazakhstan pin ~ (880, 300), Hungary pin ~ (660, 320) on the 1400x933 map */}
        <motion.path
          d="M 880 300 Q 770 180 660 320"
          fill="none"
          stroke="#B85C70"
          strokeWidth="2.5"
          pathLength={1}
          strokeDasharray="0.07 0.08"
          initial={{ strokeDashoffset: 1 }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.8, ease: "easeInOut", delay: 0.3 }}
        />
        <g>
          <circle cx="880" cy="300" r="10" fill="#B85C70" />
          <circle cx="880" cy="300" r="18" fill="none" stroke="#B85C70" strokeWidth="1.5" className="animate-fade-pulse" />
          <circle cx="660" cy="320" r="10" fill="#5C2E3A" />
          <circle cx="660" cy="320" r="18" fill="none" stroke="#5C2E3A" strokeWidth="1.5" className="animate-fade-pulse" />
        </g>
        <text x="880" y="268" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="26" fontWeight="700" fill="#5C2E3A">
          Kazakhstan
        </text>
        <text x="660" y="372" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="26" fontWeight="700" fill="#5C2E3A">
          Hungary
        </text>
      </svg>
      <figcaption className="sr-only">
        Professional experience across Kazakhstan and Hungary, with an interest in international opportunities.
      </figcaption>
    </figure>
  );
}
