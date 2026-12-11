"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Marquee from "@/components/Marquee";
import { PageAirplane } from "@/components/Airplane";
import Timeline from "@/components/Timeline";
import FlightMap from "@/components/FlightMap";
import HeroVideo from "@/components/HeroVideo";
import Magnetic from "@/components/Magnetic";
import TiltCard from "@/components/TiltCard";

const INTERESTS = [
  {
    n: "01",
    title: "Business & Operations",
    text: "Business processes, operational coordination, process optimization and business analysis.",
  },
  {
    n: "02",
    title: "Finance & Accounting",
    text: "Financial operations, accounting, financial analysis and reporting.",
  },
  {
    n: "03",
    title: "HR Technology & People Operations",
    text: "HR systems, HR analytics, payroll, timekeeping and process automation.",
  },
  {
    n: "04",
    title: "International Business & Relations",
    text: "International projects, economic diplomacy, international organizations and cross-border collaboration.",
  },
];

const DEVELOPMENT = [
  "Business Analytics",
  "Finance",
  "Digital Transformation",
  "HR Technology",
  "International Business",
  "Data and Process Optimization",
];

function AnimatedLetters({ word }: { word: string }) {
  const reduce = useReducedMotion();
  return (
    <span aria-label={word} role="text" className="inline-flex">
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 60, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroVisualY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);

  return (
    <div id="top" className="min-h-screen bg-warmwhite text-ink">
      <Nav />
      <PageAirplane />

      {/* ---------- HERO ---------- */}
      <section aria-label="Introduction" className="relative overflow-hidden pt-28 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-blob absolute -left-32 top-20 h-80 w-80 rounded-full bg-blush blur-3xl" />
          <div className="animate-blob absolute -right-24 top-64 h-96 w-96 rounded-full bg-rose/60 blur-3xl [animation-delay:-6s]" />
          <div className="animate-blob absolute left-1/3 top-96 h-64 w-64 rounded-full bg-cream blur-3xl [animation-delay:-12s]" />
        </div>

        <div ref={heroRef} className="relative mx-auto grid max-w-shell items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <p className="inline-flex items-center gap-2 rounded-full border border-rose bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-deepaccent">
              <span className="h-2 w-2 rounded-full bg-deepaccent animate-fade-pulse" aria-hidden="true" />
              Personal Brand · International Mindset
            </p>

            <h1 className="mt-6 font-display text-[clamp(4.5rem,16vw,9.5rem)] font-medium leading-[0.9] tracking-[0.06em] text-ink">
              <AnimatedLetters word="RAYMEA" />
            </h1>

            <p className="mt-6 max-w-xl font-display text-2xl font-medium italic leading-snug text-inksoft sm:text-[2rem]">
              Building a future <span className="text-shimmer not-italic">across borders</span>, business and ideas.
            </p>

            <p className="mt-5 max-w-xl leading-relaxed text-inksoft">
              An international-minded professional with experience across HR, education, quality control and
              administrative operations, exploring the intersection of business, finance and international
              development.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Magnetic>
                <a
                  href="#journey"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-deepaccent px-7 py-3.5 text-sm font-semibold text-warmwhite transition-all duration-300 hover:scale-[1.03] hover:bg-vivid"
                >
                  <span aria-hidden="true" className="animate-shine pointer-events-none absolute inset-y-0 w-1/4 bg-white/30" />
                  <span className="relative">Discover My Journey</span>
                  <span aria-hidden="true" className="relative transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
                </a>
              </Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-white/70 px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:scale-[1.03] hover:border-deepaccent hover:text-deepaccent"
              >
                Get in Touch
              </a>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ["02", "Countries of experience"],
                ["05", "Areas of experience"],
                ["04", "Professional interests"],
              ].map(([num, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-3xl font-medium text-deepaccent">{num}</dd>
                  <dd className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Hero visual — looping video inside the arch (poster image for reduced motion / no video) */}
          <motion.div style={{ y: heroVisualY }} className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative aspect-[577/1264] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-line shadow-[0_28px_60px_rgba(142,42,68,0.25)]">
                <HeroVideo />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-deepaccent/20 via-transparent to-transparent" />
              </div>
              <div className="animate-float absolute -left-4 top-16 rounded-2xl border border-line bg-white/90 px-4 py-3 shadow-lg backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 sm:-left-8">
                <p className="font-display text-lg font-medium italic text-ink">Kazakhstan → Hungary</p>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Across borders</p>
              </div>
              <div className="animate-float-slow absolute -right-3 bottom-20 rounded-2xl border border-line bg-white/90 px-4 py-3 shadow-lg backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
                <p className="font-display text-lg font-medium italic text-ink">Business · Finance</p>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Growth &amp; Strategy</p>
              </div>
              <p className="mt-4 text-center font-display text-5xl text-outline select-none" aria-hidden="true">
                A
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Marquee />

      {/* ---------- ABOUT ---------- */}
      <section id="about" aria-label="About me" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="About Me"
                title="A professional shaped by more than one world."
              />
              <p className="mt-6 font-display text-xl italic leading-relaxed text-deepaccent">
                “Curious, organized and international — interested in how businesses work, and how they can work
                better.”
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-5 leading-relaxed text-inksoft">
                <p>
                  Raymea is an international-minded professional whose background combines education connected to
                  standardization, certification and finance with hands-on experience across several business-related
                  fields.
                </p>
                <p>
                  Her professional experience spans Kazakhstan and Hungary, and covers human resources and
                  recruitment, education-related work, quality control and administrative operations in an
                  international environment. That breadth has built strong analytical thinking, organizational skills
                  and adaptability — the ability to understand how processes work, keep them structured, and adjust
                  to new contexts.
                </p>
                <p>
                  Today her focus is the intersection of business, finance and international development: business
                  operations, finance and analytics, and international projects. She is interested in how technology
                  and well-designed processes can make organizations clearer, calmer and more effective — and she
                  keeps developing in that direction.
                </p>
              </div>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Analytical thinking", "Organizational skills", "International experience", "Adaptability"].map(
                  (q) => (
                    <li
                      key={q}
                      className="flex items-center gap-3 rounded-2xl border border-rose/60 bg-palerose px-4 py-3 text-sm font-semibold text-ink"
                    >
                      <span aria-hidden="true" className="text-deepaccent">✦</span> {q}
                    </li>
                  ),
                )}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- JOURNEY / EXPERIENCE ---------- */}
      <section id="journey" aria-label="Professional journey" className="scroll-mt-24 bg-palerose/70 py-20 sm:py-28">
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Professional Experience"
              title="My journey, in five areas"
              intro="A career built across people, learning, quality and operations — in Kazakhstan and in Hungary. Select a step to explore each area."
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <div id="experience">
              <Timeline />
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee dark />

      {/* ---------- INTERESTS ---------- */}
      <section id="interests" aria-label="Professional interests" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Professional Interests"
              title="Where I am heading"
              intro="These are professional interests and potential development directions — not confirmed expertise. Each one is a field Raymea is exploring and growing into."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {INTERESTS.map((c, i) => (
              <Reveal key={c.n} delay={i * 0.08} className="h-full">
                <TiltCard className="h-full">
                <article className="group h-full rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-vivid/50 hover:shadow-[0_20px_45px_rgba(142,42,68,0.22)] sm:p-8">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-4xl font-medium text-rose transition-colors duration-300 group-hover:text-deepaccent">
                      {c.n}
                    </span>
                    <span aria-hidden="true" className="text-gold">✦</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium text-ink">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-inksoft">{c.text}</p>
                </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section id="projects" aria-label="Digital projects" className="scroll-mt-24 bg-gradient-to-b from-blush/60 via-palerose to-warmwhite py-20 sm:py-28">
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Digital Projects"
              title="A personal digital workspace"
              intro="One personal initiative, built as a digital project — a workspace for organizing what matters."
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <TiltCard>
            <article className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_24px_60px_rgba(142,42,68,0.2)] transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(142,42,68,0.28)] lg:grid-cols-2">
              <div className="relative bg-cream">
                <img
                  src="/aray_brochure/app-cover.webp"
                  alt="Illustration of the Personal Digital Application — a smartphone showing an abstract personal workspace with cards for goals, notes and calendar"
                  loading="lazy"
                  width={733}
                  height={1100}
                  className="h-auto w-full"
                />
              </div>
              <div className="p-7 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-deepaccent">
                  Featured Project · Personal Digital Application
                </p>
                <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-ink">
                  A personalized digital workspace, made for one person.
                </h3>
                <p className="mt-4 leading-relaxed text-inksoft">
                  A custom PWA application developed specifically for Raymea — a personalized digital workspace for
                  organizing personal context, goals, knowledge, career development and decisions.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-inksoft">
                  {["Personal context, in one place", "Goals and career development", "Knowledge and decisions, organized"].map(
                    (f) => (
                      <li key={f} className="flex items-center gap-3">
                        <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-blush text-deepaccent">✓</span>
                        {f}
                      </li>
                    ),
                  )}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <span className="rounded-full border border-dashed border-deepaccent/50 bg-palerose px-5 py-3 text-sm font-semibold text-deepaccent">
                    Demo link — to be added
                  </span>
                  <a
                    href="#contact"
                    className="text-sm font-semibold text-ink underline decoration-rose underline-offset-4 transition-colors hover:text-deepaccent"
                  >
                    Ask about this project →
                  </a>
                </div>
              </div>
            </article>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* ---------- INTERNATIONAL ---------- */}
      <section id="international" aria-label="International mindset" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush blur-3xl" />
          <div className="animate-blob absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-rose/50 blur-3xl [animation-delay:-9s]" />
        </div>
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="International Mindset"
              title="At home across borders"
              intro="Professional experience across Kazakhstan and Hungary — and an open interest in international opportunities, projects and collaboration beyond them."
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <FlightMap />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              ["Kazakhstan", "Where the professional journey began."],
              ["Hungary", "International administrative experience in Europe."],
              ["Beyond", "Open to international projects and opportunities."],
            ].map(([place, text]) => (
              <Reveal key={place}>
                <div className="h-full rounded-3xl border border-rose/60 bg-palerose p-6 text-center">
                  <p className="font-display text-2xl font-medium text-ink">{place}</p>
                  <p className="mt-2 text-sm leading-relaxed text-inksoft">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- DEVELOPMENT ---------- */}
      <section id="development" aria-label="Personal development" className="scroll-mt-24 bg-ink py-20 text-warmwhite sm:py-28">
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose">Personal Development</p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight sm:text-4xl lg:text-[2.75rem]">
                Always learning, always growing
              </h2>
              <p className="mt-4 leading-relaxed text-warmwhite/80">
                Continuous professional development is a direction, not a claim. These are the areas Raymea is
                interested in developing — no specific tool expertise is claimed here.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <ul className="flex flex-wrap justify-center gap-3">
              {DEVELOPMENT.map((d) => (
                <li
                  key={d}
                  className="rounded-full border border-warmwhite/25 bg-white/5 px-5 py-2.5 text-sm font-medium text-warmwhite transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-white/10"
                >
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" aria-label="Contact" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-[2rem] border border-rose/60 bg-gradient-to-br from-blush via-palerose to-cream px-6 py-12 text-center sm:px-12 sm:py-16">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-deepaccent">Contact</p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
                Let&apos;s connect and create new opportunities.
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-inksoft">
                If you&apos;d like to talk about business, finance, international projects — or simply say hello —
                I&apos;d love to hear from you.
              </p>
              <dl className="mx-auto mt-10 grid max-w-xl gap-4 text-left sm:grid-cols-3">
                {[
                  ["Email", "To be added", "#"],
                  ["LinkedIn", "To be added", "#"],
                  ["Location", "To be added", "#"],
                ].map(([label, value, href]) => (
                  <div key={label} className="rounded-2xl border border-rose/60 bg-white/80 p-5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-deepaccent">{label}</dt>
                    <dd className="mt-2">
                      <a href={href} className="text-sm font-medium text-ink underline decoration-rose underline-offset-4 hover:text-deepaccent">
                        {value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-xs text-muted">
                Contact details are placeholders — they will be added here once confirmed.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-rose/60 py-8">
        <div className="mx-auto flex max-w-shell flex-col items-center justify-between gap-3 px-5 text-sm text-muted sm:flex-row sm:px-8">
          <p>© 2026 RAYMEA</p>
          <p className="font-display italic">Designed with intention.</p>
          <a href="#top" className="font-semibold text-ink transition-colors hover:text-deepaccent">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
