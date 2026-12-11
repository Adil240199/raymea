export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-deepaccent">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-base leading-relaxed text-inksoft">{intro}</p> : null}
    </div>
  );
}
