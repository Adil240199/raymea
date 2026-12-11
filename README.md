# RAYMEA — Personal Professional Brand Website

A premium, editorial personal brand website for **RAYMEA** — “Building a future across borders, business and ideas.”

- **Live site (GitHub Pages):** https://adil240199.github.io/aray_brochure
- **Stack:** Next.js 14 + TypeScript + Tailwind CSS 3 + Framer Motion, static export (`output: "export"`), deployed via GitHub Actions to GitHub Pages.

## Sections

- **Hero** — animated RAYMEA typography, headline, CTAs, real Canva artwork (`public/hero-arch.webp`: blush-pink arch with gold botanical line art and a paper airplane), floating info cards, parallax, scroll-driven airplane.
- **Marquee** — running text strips (“International Mindset • Business & Finance • Growth & Strategy • …”).
- **About** — concise professional biography (Kazakhstan & Hungary; HR, education, quality control, administrative operations; education connected to standardization, certification and finance).
- **Journey / Experience** — interactive, clickable five-step timeline of areas of experience (no invented employers, titles or dates).
- **Interests** — four numbered cards, explicitly framed as professional interests and development directions, not confirmed expertise.
- **Digital Projects** — featured Personal Digital Application (custom PWA workspace for personal context, goals, knowledge, career development and decisions) with a real illustrated cover (`public/app-cover.webp`).
- **International Mindset** — dotted world-map artwork (`public/world-map.webp`) with an animated Kazakhstan → Hungary flight path and labelled pins; scroll-driven airplane.
- **Personal Development** — focus areas as interests/development only; no tool expertise claimed.
- **Contact** — “Let’s connect and create new opportunities.” with placeholders (see below).
- **Footer** — © 2026 RAYMEA, “Designed with intention.”

## Visual assets (real, not placeholders)

| File | Source | Size |
| --- | --- | --- |
| `public/hero-arch.webp` | Canva `generate-image` (media id MAHdbcmMGMQ, [Open generated image](https://www.canva.com/M/MAHdbcmMGMQ)), tight-cropped to the arch, WebP q84 | ~30 KB |
| `public/world-map.webp` | Image generation, dotted world-map texture, resized to 1400 px, WebP q78 | ~88 KB |
| `public/app-cover.webp` | Image generation, phone mockup illustration, resized to 1100 px, WebP q80 | ~19 KB |
| `public/favicon.svg` | Hand-made “A” monogram in rose | 238 B |

No photos of a real person are used anywhere; all visuals are abstract/editorial illustrations in the RAYMEA palette (blush pink, pale rose, warm white, cream, deep rose, soft gold).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

## Placeholders to fill in

- **Demo URL** — Personal Digital Application demo link (currently shown as “Demo link — to be added” in `app/page.tsx`).
- **Email** — contact email (placeholder in the Contact section).
- **LinkedIn** — LinkedIn profile URL (placeholder in the Contact section).
- **Location** — location text (placeholder in the Contact section).

## Notes

- Reduced-motion preferences are respected (`prefers-reduced-motion` disables marquee, float, parallax and dash animations).
- Responsive, semantic HTML, accessible navigation (aria labels, focus-visible styles), SEO + Open Graph metadata.
- No employers, job titles, qualifications, achievements, dates, contact details or tech skills are invented anywhere on the site.
