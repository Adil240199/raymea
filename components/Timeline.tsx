"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

export type TimelineStep = {
  area: string;
  title: string;
  text: string;
  tag: string;
};

const STEPS: TimelineStep[] = [
  {
    area: "People",
    title: "Human Resources and Recruitment",
    text: "Experience in HR and recruitment — working with people, selection processes and the human side of organizations.",
    tag: "HR & Recruitment",
  },
  {
    area: "Learning",
    title: "Education and Training",
    text: "Experience in education-related work, supporting learning environments and the development of others.",
    tag: "Education",
  },
  {
    area: "Quality",
    title: "Quality Control",
    text: "Experience in quality control — attention to standards, detail and doing things properly, first time and every time.",
    tag: "Quality Control",
  },
  {
    area: "Operations",
    title: "Administrative Operations",
    text: "Experience in administrative operations, including in an international environment — coordination, structure and keeping things running.",
    tag: "Administration",
  },
  {
    area: "Global",
    title: "International Work Environment",
    text: "Professional experience across Kazakhstan and Hungary — adapting to different cultures, systems and ways of working.",
    tag: "Kazakhstan · Hungary",
  },
];

export default function Timeline() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.85", "end 0.45"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <div>
      {/* Scroll progress line that fills as you move through the timeline */}
      <div aria-hidden="true" className="relative mb-6 h-1 overflow-hidden rounded-full bg-rose/70">
        <motion.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-gradient-to-r from-deepaccent via-vivid to-gold" />
      </div>
      <ol ref={listRef} className="relative flex flex-col gap-3 sm:grid sm:grid-cols-5 sm:gap-4" role="list">
        <span aria-hidden="true" className="absolute left-[19px] top-4 bottom-4 w-px bg-rose sm:hidden" />
        {STEPS.map((s, i) => {
          const isActive = i === active;
          return (
            <motion.li
              key={s.title}
              className="relative"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ type: "spring", stiffness: 220, damping: 18, delay: i * 0.06 }}
            >              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                aria-label={`Show ${s.title}`}
                className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 sm:flex-col sm:gap-0 sm:p-5 ${
                  isActive
                    ? "border-deepaccent/40 bg-white shadow-[0_12px_32px_rgba(184,92,112,0.14)]"
                    : "border-rose/70 bg-white/60 hover:border-deepaccent/30 hover:bg-white"
                }`}
              >
                <span
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-base font-semibold transition-colors ${
                    isActive ? "bg-deepaccent text-white" : "bg-blush text-deepaccent group-hover:bg-rose"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pt-1 sm:pt-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-deepaccent">
                    {s.area}
                  </span>
                  <span className="mt-1 block font-display text-lg font-medium leading-snug text-ink">{s.title}</span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ol>

      <div className="mt-6 rounded-3xl border border-rose/60 bg-gradient-to-br from-palerose to-cream p-6 sm:p-8" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <p className="inline-block rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-deepaccent">
              {step.tag}
            </p>
            <h3 className="mt-3 font-display text-2xl font-medium text-ink">{step.title}</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-inksoft">{step.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="mt-4 text-center text-sm text-muted">
        Areas of experience are described broadly — no employers, job titles or dates are claimed here.
      </p>
    </div>
  );
}
