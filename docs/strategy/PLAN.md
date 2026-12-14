# Plan

How the brief ([app-marketing-strategy.md](../app-marketing-strategy.md)) becomes the fourteen
deliverables in this folder, in what order, and what is needed from the owner at each step.

The brief asks for a complete playbook. It is done in batches, each one reviewed before the next,
because later deliverables (website, funnel, roadmap) depend on choices made in earlier ones
(decisions, positioning, pricing). Each batch is one pull request in this repo.

## Order of work

| Batch | Deliverables | Why in this order | Needs from the owner |
|---|---|---|---|
| 0 · Structure *(this one)* | This plan, [decisions.md](decisions.md), the empty deliverable files | The brief and the app disagree in places; settle that first | Answers to D1–D9 |
| 1 · From the facts | 09 privacy and trust, 10 product readiness, domain check for D2 | Both rest on the app as it is, not on research. 10 also starts the product fixes, which take longest | Review; pick a domain |
| 2 · Research | 02 market and competitors, sources log | Positioning and pricing need evidence. Every fact gets a link and a date | Spot-check sources you know |
| 3 · Audience and offer | 03 audience and positioning (with the interview and survey kit), 04 pricing | Built on 02. The interview kit lets real conversations start early | Run 5 interviews with the kit, if possible |
| 4 · Site and demo | 06 demo spec, 05 website blueprint and homepage copy | The demo is the main step before download, so its story shapes the homepage | Review the Romanian copy as a native speaker |
| 5 · Getting found | 07 organic marketing (30-day calendar, 12 articles, 5 videos), 08 funnel, 12 KPIs | Needs the positioning and the site structure | Choose the channels you'll keep up |
| 6 · Pulling it together | 11 roadmap, 13 risks, 14 first ten actions, 01 executive summary | The summary is written last, from everything above | Approve the roadmap |

After batch 4 the website is built in this repo and published with GitHub Pages (on the domain
from D2). Product changes found in batch 1 are made in the main repo alongside, as separate
pull requests.

## What can start before the plan is finished

These don't depend on the strategy and shorten the path to launch:

- **Romanian demo household** (C5): realistic fictional names, clearly marked as illustrative,
  in the app's demo data. Then the screenshots and the online demo are rebuilt from it.
- **Update address on your own domain** (D2), while almost no one has the app installed.
- **macOS and Linux labelling** (D1) on the releases page.

## How each deliverable is written

- Facts, assumptions and recommendations are kept apart and labelled.
- Every market fact, price and statistic has a link and the date it was checked, in
  [research/sources.md](research/sources.md).
- Every product claim is checked against the app (its code, README and
  [app-context.md](../app-context.md)). No feature is promised that doesn't exist.
- Each recommendation says what to do, why, how, what it needs, how long it takes, what to expect
  and how to measure it, as the brief asks.
- Romanian copy is written in Romanian, not translated, and marked for a native read.

## Status

| # | Deliverable | Batch | Status |
|---|---|---|---|
| 01 | [Executive strategy](01-executive-strategy.md) | 6 | not started |
| 02 | [Market and competitor research](02-market-research.md) | 2 | not started |
| 03 | [Target audience and positioning](03-audience-positioning.md) | 3 | not started |
| 04 | [Pricing strategy](04-pricing.md) | 3 | not started |
| 05 | [Website blueprint](05-website-blueprint.md) | 4 | not started |
| 06 | [Interactive demo specification](06-demo-spec.md) | 4 | not started |
| 07 | [Organic marketing strategy](07-organic-marketing.md) | 5 | not started |
| 08 | [Sales funnel](08-sales-funnel.md) | 5 | not started |
| 09 | [Privacy and trust package](09-privacy-trust.md) | 1 | not started |
| 10 | [Product readiness checklist](10-product-readiness.md) | 1 | not started |
| 11 | [Launch roadmap](11-launch-roadmap.md) | 6 | not started |
| 12 | [KPI dashboard](12-kpis.md) | 5 | not started |
| 13 | [Risk register](13-risk-register.md) | 6 | not started |
| 14 | [Immediate action plan](14-immediate-actions.md) | 6 | not started |
