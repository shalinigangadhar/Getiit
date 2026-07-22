# GETIIT Website

Marketing website for **GETIIT** ("Global Electronic Transformation & Innovative Information Technology"), a Bengaluru-based IT consulting and services company focused on the education sector.

This repository contains the full site plus two implementation paths for the same content and design system.

## What is in here

```text
brand/         Canonical brand assets and logo files
content/       Copy deck, design research, and logo usage notes
docs/          Source material and original brand files
landing/       Simple entry page that links to both builds
html-refined/  Static HTML + CSS implementation
react-version/ React + Vite implementation
.github/       GitHub Actions deployment workflow
```

## Site variants

| Variant | Stack | Notes |
| --- | --- | --- |
| `html-refined/` | Semantic HTML, plain CSS, tiny vanilla JS | Fast static build that can be hosted anywhere |
| `react-version/` | React, Vite, plain CSS | Multi-page app with reusable components |

Both variants share the same branding, content, and design tokens.

## Local use

- `landing/index.html` can be opened directly in a browser.
- `html-refined/` can be served as a static site.
- `react-version/` has its own README with setup and run instructions.

## Design notes

- Fonts are self-hosted in the repo.
- Styling is hand-written CSS, not a UI framework.
- Copy is condensed from the source material so the site stays focused on the business story and services.

## Deployment

The repository is set up for GitHub Pages via the workflow in `.github/workflows/deploy.yml`.
Pushing to the default branch publishes the site assets to the configured Pages destination.

