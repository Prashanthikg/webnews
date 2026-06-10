# webnews.in — React + Vite + Tailwind

The Kannada technology news portal **webnews.in** (_ತಂತ್ರಜ್ಞಾನದ ನಾಡಿಮಿಡಿತ_), rebuilt
as a single-page React app with Vite and Tailwind CSS.

## Run it

```bash
cd react-app
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

> Requires Node 18+.

## What's inside

| Route | Page | Source |
|-------|------|--------|
| `/` | Homepage (lead grid, startups, AgriTech split, opinion, Deal Sheet) | `src/pages/Home.jsx` |
| `/section/:key` | Section page — one component, seven verticals | `src/pages/Section.jsx` |
| `/article/:slug` | Long-read article with reading-progress bar | `src/pages/Article.jsx` |

Section keys: `tech`, `agri`, `ai`, `start`, `gadg`, `cyber`, `policy`.

## Structure

```
react-app/
├── index.html               # <body class="kn">, Google Fonts (Kannada + Latin)
├── tailwind.config.js        # design tokens → theme (colors, fonts)
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx              # entry + BrowserRouter
    ├── App.jsx               # routes
    ├── index.css             # @tailwind base/components/utilities
    ├── styles/editorial.css  # editorial component layer (CSS vars + classes)
    ├── data/
    │   ├── nav.js            # primary + footer navigation
    │   ├── home.js           # homepage content (Kannada)
    │   ├── sections.js       # all 7 sections' content (Kannada)
    │   └── article.js        # the demo article (Kannada)
    └── components/
        ├── UtilityBar.jsx    # live kn-IN date
        ├── Masthead.jsx      # wordmark + markets snapshot (compact variant)
        ├── SectionNav.jsx    # sticky nav, active state from route
        ├── Footer.jsx
        ├── Story.jsx         # generic teaser
        ├── Placeholder.jsx   # hatched image slot
        └── ScrollToTop.jsx   # scroll reset + #anchor handling
```

## Styling approach

Tailwind is the build pipeline and exposes the brand tokens (`bg-accent`,
`font-serif`, `text-ink`, …) via `tailwind.config.js`. The heavier editorial
treatments — the three-column rules, drop caps, the dark opinion band, the
funding table — live in `src/styles/editorial.css`, authored against the **same**
CSS variables (`--ink`, `--accent`, `--rule`…) defined in `:root`. This keeps
type-heavy editorial layout maintainable while leaving Tailwind utilities free
for new work.

Kannada typography: **Noto Serif Kannada** (headlines) + **Noto Sans Kannada**
(body/UI). Letter-spacing is relaxed and synthetic italics disabled on Kannada
display text (see the `body.kn` rules at the top of `editorial.css`).

## Content

All copy is real, original Kannada — extracted from the design build into the
`src/data/*.js` modules so you can edit stories without touching markup.
Imagery is intentionally left as labelled `<Placeholder>` slots; replace each
with a real `<img>` (keep the wrapper so the aspect ratio holds).

## Notes for handoff

- Story links currently all point to the single demo article. Wire real slugs in
  `data/*.js` and add entries under `/article/:slug` as the catalogue grows.
- The markets ticker and "today's briefing" are static placeholders in
  `Masthead.jsx` — point them at a feed when available.
- Routing uses `BrowserRouter`; if you deploy to static hosting without SPA
  rewrites, switch to `HashRouter` in `src/main.jsx`.
