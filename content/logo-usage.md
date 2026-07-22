# Logo usage note

Three source logos were supplied (in `docs/`) and copied into `brand/` with clear
names. A fourth, code-drawn SVG mark was created for crisp UI use. Here is where
each is used and why.

| Asset (`brand/`) | Source | Where it's used | Why |
|---|---|---|---|
| `logo-icon.png` | `docs/logo_notext.png` — flame only, transparent | **Hero visual** on both variants (with a soft glow) | The name-less, transparent flame is the cleanest "statement" image; the glow treats it as artwork, not a label. |
| `logo-lockup.png` | `docs/logo_bg.png` — flame + wordmark, transparent | **Footer** on both variants (dark background) | The full transparent lockup reads correctly on the dark footer where a signature/sign-off belongs. |
| `logo-social.png` | `docs/logo.png` — flame + wordmark on **white** | **Open Graph / social image** only (`og:image`) | Its baked-in white background is wrong for on-page placement over colours, but ideal as a share thumbnail / print asset. |
| `flame-mark.svg` | Hand-drawn re-creation of the flame | **Favicon** (both), **nav mark** (HTML via `<img>`, React via the `FlameIcon` component), decorative accents | Vector = crisp at any size, themeable, and dependency-free. Keeps the small UI mark sharp where a large PNG would be wasteful or blurry. |

## Why not use one logo everywhere

- The **on-white** version (`logo.png`) would show an ugly white box on the site's
  coloured/gradient surfaces, so it is kept off-page (social/print only).
- The **icon-only** flame is used wherever the wordmark would be redundant (the
  nav already spells out "GETIIT" in text; the hero is a visual).
- The **full lockup** is reserved for the footer, the one place a complete,
  self-contained brand sign-off is appropriate.

## The wordmark

In the header, "GET**IIT**" is set as live text (not an image) with the "IIT"
tinted in the brand blue. This keeps the navigation crisp, selectable and
accessible, and pairs with the flame mark beside it. The flame in the nav is the
SVG (`FlameIcon` in React, `flame-mark.svg` via `<img>` in the HTML build), so it
stays sharp on any screen and follows the theme.
