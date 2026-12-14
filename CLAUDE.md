# Northstar Wealth website: notes for Claude Code

- Start from `docs/app-context.md`: it describes the app, its audience, the claims we can and can't
  make, the assets (screenshots, online demo) and the open questions.
- The strategy brief is `docs/app-marketing-strategy.md`. The work lives in `docs/strategy/`:
  `PLAN.md` (order of work and status), `decisions.md` (corrections to the brief and open
  decisions: follow the recorded answers), one file per deliverable, and `research/sources.md`
  (every external fact with its link and the date it was checked).
- Where the brief and the app disagree, the app wins: see the corrections in `decisions.md`.
- The app's source is the private repo `maierwalter/northstar-wealth` (locally
  `~/code/personal/northstar-wealth`). Check features there before claiming them on the site, and
  update `docs/app-context.md` when they change.
- Never change files in `maierwalter/northstar-wealth-releases` from here: installed apps read
  their updates from its GitHub Pages (`stable.json`, `beta.json`).
- This repo is public. Keep secrets, private figures and anything personal out of it.
- Every page and claim must stay within the disclaimer: estimates, not financial advice.
- Commit messages: Conventional Commits, imperative mood, lower case, e.g.
  `docs: add the pricing section`, `feat(site): add the landing page`.
