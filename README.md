# GETIIT — Website

Marketing website for **GETIIT** ("Global Electronic Transformation & Innovative
Information Technology"), a Bengaluru-based IT consulting & services company
specializing in the **education sector**.

The site is delivered as **two implementations** of the same product concept,
built to the theme **"Enabling Transformation."**

```
.
├── brand/            Canonical brand assets (logos + SVG flame mark)
├── content/          Copy deck, design research & logo-usage notes
├── docs/             Original source material (business plan PDF + raw logos)
├── landing/          Root landing page linking to both builds (for deploy)
├── html-refined/     Variant 1 — hand-built HTML + CSS
├── react-version/    Variant 2 — React + plain CSS (Vite, multi-page)
└── .github/workflows/deploy.yml   GitHub Pages deployment (both builds)
```

## The two variants

| | `html-refined/` | `react-version/` |
|---|---|---|
| Stack | Semantic HTML5, plain CSS, tiny vanilla JS | React + Vite, plain CSS (no Tailwind) |
| Shape | Single-page, anchor nav | Multi-page routes + components |
| Purpose | Fast, zero-build, host anywhere | Extensible product site |

Both builds share one design system (blue flame gradient, Plus Jakarta Sans +
Fraunces, light + dark) and the same information architecture.

## Running locally

- **HTML:** open `html-refined/index.html` in a browser, or serve the folder
  with any static server. No build step.
- **React:** `cd react-version && npm install && npm run dev` (see
  `react-version/README.md`).

## Deployment — GitHub Pages (both builds)

Pushing to `main`/`master` runs `.github/workflows/deploy.yml`, which builds the
React app and publishes a single Pages site with both builds as subpaths:

- `https://<user>.github.io/<repo>/`               → landing page
- `https://<user>.github.io/<repo>/html-refined/`  → HTML build
- `https://<user>.github.io/<repo>/react/`         → React app

The workflow derives the React `base` path from the repo name automatically —
nothing to hand-edit. **One-time setup:** in the repo, go to
**Settings → Pages → Build and deployment → Source → “GitHub Actions.”**

The React app uses `HashRouter`, so its deep links (e.g. `/react/#/approach`)
work on Pages without server rewrites.

## Design notes

- Content is compressed from a 71-page business plan into what a visitor needs;
  enterprise-catalog filler was intentionally left out. See `content/`.
- No Tailwind, no external UI frameworks, no external font/CDN requests — fonts
  are self-hosted. CSS is token-driven and modular so the look changes from one
  place (`tokens.css`).
