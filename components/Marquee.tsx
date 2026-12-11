const PHRASES = [
  "International Mindset",
  "Business & Finance",
  "Growth & Strategy",
  "People & Operations",
  "Across Borders",
];

export default function Marquee({ dark = false }: { dark?: boolean }) {
  const row = [...PHRASES, ...PHRASES];
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y py-4 ${
        dark ? "border-ink/10 bg-ink text-warmwhite" : "border-rose/60 bg-blush/70 text-ink"
      }`}
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((p, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8">
                <span className="font-display text-lg italic sm:text-xl">{p}</span>
                <span className={dark ? "text-gold" : "text-deepaccent"} aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
