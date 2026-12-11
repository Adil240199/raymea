const PHRASES = [
  "International Mindset",
  "Business & Finance",
  "Growth & Strategy",
  "People & Operations",
  "Across Borders",
];

function Row({ reverse = false, outline = false, dark = false }: { reverse?: boolean; outline?: boolean; dark?: boolean }) {
  const row = [...PHRASES, ...PHRASES];
  return (
    <div className={`flex w-max items-center gap-8 whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
      {[0, 1].map((half) => (
        <div key={half} className="flex items-center gap-8">
          {row.map((p, i) => (
            <span key={`${half}-${i}`} className="flex items-center gap-8">
              <span
                className={
                  outline
                    ? "font-display text-lg italic sm:text-xl text-outline"
                    : "font-display text-lg italic sm:text-xl"
                }
              >
                {p}
              </span>
              <span className={dark ? "text-gold" : "text-deepaccent"} aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Two marquee rows moving in opposite directions; second row uses outlined text. */
export default function Marquee({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y py-3 ${
        dark ? "border-ink/10 bg-ink text-warmwhite" : "border-line bg-blush/70 text-ink"
      }`}
    >
      <Row dark={dark} />
      <div className="mt-2 border-t border-current/10 pt-2 opacity-80">
        <Row reverse outline dark={dark} />
      </div>
    </div>
  );
}
