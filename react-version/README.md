# GETIIT — React variant

The React + plain-CSS implementation of the GETIIT website. Multi-page, built
with Vite. **No Tailwind or CSS framework** — all styling is hand-written plain
CSS using the shared design tokens.

## Run

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## How it's organised

```
src/
├── main.jsx              App entry (loads tokens.css + global.css)
├── App.jsx               Routes
├── data/
│   └── content.js        ← ALL copy lives here. Edit this to change wording.
├── styles/
│   ├── tokens.css        Design system (same file as the HTML variant)
│   └── global.css        Reset + shared primitives (.container, .btn, .eyebrow…)
├── components/           Reusable pieces, each with its own .css
│   ├── Layout, Header, Footer, Logo, ThemeToggle
│   ├── FlameIcon         Inline SVG flame mark (scalable, themeable)
│   ├── Reveal            Scroll-into-view wrapper
│   ├── PillarCard, EngagementModels, CTASection, ContactForm
└── pages/                One file + .css per route
    ├── Home, Capabilities, Industries, Approach, Contact
```

## Where to change things

- **Text:** `src/data/content.js` (single source of truth).
- **Look & feel:** `src/styles/tokens.css` (colours, type, spacing) — one change
  updates the whole site.
- **A component's layout:** the `.css` file sitting next to that component.

## Notes

- Routing uses `react-router-dom` (`BrowserRouter`); works under `npm run dev`
  and `npm run preview`.
- The contact form is front-end only — it validates and shows a success state
  but does not post anywhere.
- Logos are served from `public/`: `logo-icon.png` (hero), `logo-lockup.png`
  (footer), `logo-social.png` (Open Graph), `flame-mark.svg` (favicon). The nav
  mark is drawn in code via `FlameIcon`.
