# Design research & principles (working guideline)

Condensed from a study of Linear, Stripe, Vercel, Notion, McKinsey Digital,
Thoughtworks, Coursera and award-page conventions. These are the principles we
apply to the GETIIT redesign — not to copy any site, but to adopt the mechanics
that make premium sites feel intentional.

## The 12 principles we're applying
1. **Restraint on the brand blue** — accent ≈ 3% of the page; neutrals carry it.
2. **Headings: large + medium weight (550–600), never 700+ black.**
3. **Tighten large type** (line-height 1.05–1.15, letter-spacing −2%); **open small caps** (+0.1em).
4. **One modular scale** for type (≈1.25×) and an **8pt spacing grid** — no one-off values.
5. **Generous, *varied* section padding** (desktop ~112–160px) to create pacing, not flat spacing.
6. **Asymmetry + alternating rows**; kill the centered-everything layout.
7. **Editorial devices** — eyebrows, oversized numerals (01–04), one serif for pull-quotes.
8. **Borders over shadows** — hairline keylines + subtle layered shadows; no big glows.
9. **Nested radius system**, leaning a little sharper for a serious consultancy tone.
10. **Diagrams / real structure over generic icon rows** to prove value.
11. **1–2 dark "punctuation" sections** for stats/CTA where the flame brand shines.
12. **CTA cadence of 4–5** down the page; one solid primary style; a closing CTA band.

## Concrete specs we adopt
- **Type scale (Major Third 1.25×):** 13 · 15 · 16/18 body · 20 · 25 · 31 · 39 · 49 · 61px display.
- **Weights:** 400 body · 500 interactive/labels · 600 headings. Drop all 700/800.
- **Line-height:** body 1.6 · subhead 1.35 · display 1.05–1.12.
- **Measure:** body copy capped ~65ch.
- **Letter-spacing:** display −0.02em to −0.03em; all-caps eyebrows +0.1em; body 0.
- **Neutrals:** tuned ink (~#0E1526) and off-white (~#F7F9FC), a cool-gray ramp — no pure #000/#fff, no random opacities.
- **Gradient use:** only as low-saturation atmosphere on dark sections; never on buttons.
- **Radius:** 6 / 10 / 14 / 999px, nested (inner = outer − padding).
- **Borders/shadows:** 1px hairline (~6–10% ink) + layered subtle shadow (`0 1px 2px`, `0 10px 30px` at ≤8% ink). No neon glow.
- **Hover:** translateY(−2–4px), border brighten, 150–200ms ease. Small and fast.
- **Icons:** one set, one stroke weight; monochrome ink/brand.

## AI "tells" we're removing from the current build
- System-font stack + **700-weight headings** → real bundled typeface + 600 weight.
- **Flame gradient used broadly** (nav underline, tags, borders, bullets) → reserved for scarce accent + dark sections.
- **Uniform centered section heads + even card grids** → asymmetric, alternating, editorial.
- **Glow layers** (`--glow-flame`) as decoration everywhere → limited to 1–2 dark moments.
- **Flat spacing** → varied vertical rhythm.
- **Generic icon row carrying the value prop** → a real "connected platform" diagram + refined icons.
