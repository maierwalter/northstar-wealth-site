# Northstar Wealth website

The website and marketing work for [Northstar Wealth](docs/app-context.md), a local, encrypted
personal-finance desktop app for Romanian households.

| Path | What it is |
|---|---|
| `docs/app-context.md` | What the app is, who it is for, how it works, what exists so far, open questions |
| `docs/app-marketing-strategy.md` | The brief for the go-to-market strategy |
| `docs/strategy/` | The strategy itself: [the plan](docs/strategy/PLAN.md), [open decisions](docs/strategy/decisions.md) and one file per deliverable |
| `site/` | The built landing page: `index.html` (Romanian), `en/index.html` (English), `assets/` |
| `src/build.mjs` | Builds both pages from one template |
| `src/content/ro.mjs`, `src/content/en.mjs` | All the page copy, one file per language |

## The landing page

Plain HTML, CSS and a small script: no framework, no tracking, nothing loaded from other sites.
The font (Instrument Sans, under the SIL Open Font License), the dawn background and the
screenshots are served from `site/assets/`.

Eight sections, running from night to day: the opening at dawn; every bank sees one piece; one
household, three futures; the crisis test; the way through (with the sunrise); privacy; what to
know about the beta, with the questions; and the download. Every figure is the fictional demo
household's, as the screenshots and the online demo show it.

```sh
npm run build   # writes site/index.html and site/en/index.html
npm run serve   # http://localhost:4321/ (Romanian) and /en/ (English)
```

Change the copy in `src/content/*.mjs`, then build. Don't edit the HTML in `site/` by hand: the
build overwrites it. The download button reads the newest installer and version from the app's
update file (`beta.json`) when the page loads, so a new release needs no change here.

Every push to `main` publishes `site/` to GitHub Pages
(https://maierwalter.github.io/northstar-wealth-site/), through `.github/workflows/pages.yml`. The
workflow rebuilds the pages first and stops if the committed HTML doesn't match the content files,
so build before you commit.

The page links to the releases repo:

- Downloads: https://github.com/maierwalter/northstar-wealth-releases/releases
- Online demo: https://maierwalter.github.io/northstar-wealth-releases/demo/
- Screenshots: `https://maierwalter.github.io/northstar-wealth-releases/screenshots/`

This repo is public: anything committed here can be read by anyone.
