# Northstar Wealth: context for the website and marketing

As of 14 December 2026. This is the background for the landing page and the marketing work: what
the app is, who it is for, how it works, what exists so far and what is still open. The source of
truth for features is the app's own README and business overview, in the private
`maierwalter/northstar-wealth` repo; update this file when they change.

## In one sentence

Northstar Wealth gives a Romanian household one honest answer to "are we on track?", from today's
balances to retirement, without its data leaving the computer.

Tagline used in the app: *Your family's financial direction.*

## The problem it solves

A family's money is spread across salaries, RON and EUR loans with variable rates, property,
savings, investments, children's accounts and three pension pillars. Each bank or fund shows only
its own piece. Spreadsheets break when rates, inflation or the exchange rate change, and they rarely
model Romanian tax, payroll and pension rules. An adviser sees the whole picture only at a meeting.

Northstar puts every piece in one encrypted place, runs it forward month by month under three
scenarios, tests it against crises, and says what to fix and by how much.

## Who it is for

- A two-adult household in Romania that plans together, in one shared view.
- Salaried adults with mortgages or personal loans (often variable: IRCC, ROBOR, EURIBOR), property,
  children, savings in RON and EUR, and retirement ahead.
- People who want to see and check the numbers themselves, rather than hand them to a bank app or
  an adviser, and who care that their financial data stays private.

It started as the author's own tool for planning their family's finances; it is now being distributed publicly,
for free (see *Open questions*).

## What it does

Fourteen pages, from today's figures to retirement:

| Area | What it does |
|---|---|
| Setup | A wizard walks through household, income, savings, loans, properties and goals; each also has its own page |
| Dashboard | Net worth, total debt, what is left this month, plan status, warnings, goals, payments due in the next 30 days |
| Income & cash flow | Gross to net under Romanian payroll rules (CAS, CASS, income tax, the personal deduction table), extra income, child allowance, expenses |
| Loans | Fixed, variable (index + margin) and fixed-then-variable rates; full schedules; early repayment simulator; debt-to-income |
| Properties and assets | Value, equity against the linked loan, rent (with the 10% rent tax), running costs, renovations; cash, children's accounts, investments, cars |
| Goals | Money to spend by a date (university fund, house build) or a balance to keep; on track or short, per scenario, and how much to save each month |
| Life events | Buying or selling property, a new car, a new loan, one-off amounts |
| Projections | Month by month over 5, 10, 20, 30 years or until retirement; three scenarios side by side; in future or today's euros |
| Check-ins and plans | Monthly or quarterly snapshots; saved plan versions; plan versus actual (below, on, ahead of plan) |
| Crisis tests | Single shocks, a full crisis path, or nine historical crises from the 1973 oil shock to Romania 2009–12 and 2022 |
| Warnings and fixes | Eight rules checked in the base and pessimistic cases; two to four fixes per warning, worked out from your own numbers and tried side by side before changing anything |
| Pensions | Pillar 1 points under Law 360/2023 (with a guide to getting your data from CNPP); Pillar 2 and 3 funds; lump sum versus monthly payout |
| Settings | Every rate, threshold and assumption, each with its source and date |

Also: every chart can be shown as a table or exported as a PNG; a privacy button hides every
amount (for screen sharing); light and dark themes; checked against WCAG 2.1 AA.

### The loop

1. **Enter** the household once (wizard or pages).
2. **Project** it month by month, three scenarios, in EUR.
3. **Test** it against shocks, full crises and historical crises.
4. **Fix** what the warnings flag, trying each fix side by side.
5. **Check in** each month; the new figures feed the projection and are compared with the saved plan.

## What sets it apart

- **Specific to Romania.** Payroll, the personal deduction, the child allowance, IRCC and ROBOR
  loans, the 10% rent tax and the Law 360/2023 pension points are modelled, not approximated.
- **Exact and explainable.** Money uses exact decimals, never floating point. Every assumption
  shows its source and date and can be changed.
- **From numbers to action.** Warnings come with fixes you can try before changing anything.
- **Private by design.** Local only, encrypted, no account, no cloud, no tracking.

Compared with the alternatives:

| | Bank and fund apps | Spreadsheet | Adviser | Northstar Wealth |
|---|---|---|---|---|
| Whole household in one view | One provider each | If you build it | At each meeting | Yes |
| Romanian tax, payroll, loans and pensions | Partly | If you build it | Yes | Built in, with sources |
| Projection to retirement in three scenarios | No | Hard to keep right | Occasionally | Every time you open it |
| Crisis tests | No | Rarely | Sometimes | Shocks, full paths, nine historical crises |
| Says what to fix and by how much | No | No | Yes | Two to four fixes per warning |
| Tracks progress against a plan | Balances only | Manual | At review time | Check-ins against saved plans |
| Where your data lives | The provider | Your file | The adviser | Your computer, encrypted |

## How it works (for privacy and trust claims)

- **A desktop app** for Windows, macOS and Linux. Inside it, a local server and the web interface
  run on the user's own computer; the server only answers the app's own window.
- **Encrypted at rest.** The database is SQLCipher, locked by a random data key, which is wrapped
  by the user's password and, separately, by a recovery key shown once at setup. Without either,
  the data can't be recovered: there is no "forgot password".
- **Backups stay encrypted**: one file, restorable in Settings. The app backs up automatically
  before upgrades and rolls back a failed upgrade.
- **Network use.** Works fully offline. The only outbound requests are the National Bank of
  Romania's daily EUR/RON rates (`curs.bnr.ro`) and the update check (one small file from GitHub
  Pages). No accounts, no analytics, no tracking. Fonts, icons and charts are bundled.
- **Updates.** The app checks when it opens or on request, shows the release notes, backs up the
  data, then installs. Every update is signed and verified against the project's key. Two
  channels: Stable (default) and Beta.

## Claims to be careful with

- **Not financial advice.** Everything is an estimate based on the inputs and assumptions entered.
  Use the disclaimer: *"These are estimates, not financial advice. Rates and legal references may
  be out of date; verify them with a qualified professional before making financial decisions."*
- **Romania only** in its rules (tax, payroll, loans, pensions). The interface is in **English**.
- **Manual entry.** No bank connections, no imports, no multi-user accounts; one household per
  installation.
- **Not modelled yet:** changes to the personal deduction table in later years; crisis shocks to
  extra income, rent and pensions; Pillar 1 points from years without a salary, the
  early-retirement reduction, and tax on private pension payouts.
- **Unsigned installers.** There is no Apple or Microsoft developer certificate yet, so Windows
  SmartScreen and macOS Gatekeeper warn on first open. The site should explain this plainly.
- **Beta.** Only betas are out (see below); say so on the site.

## What exists so far

### Releases

| Version | Date | Notes |
|---|---|---|
| 0.2.0-beta.1 | 13 Dec 2026 | First public build: desktop app, updater, offline FX, upgrade safety |
| 0.2.0-beta.2 | 13 Dec 2026 | Fixes the white window on Windows |

No stable release yet. Installers: Windows 10/11 (64-bit, `.exe`), macOS Apple silicon and Intel
(`.dmg`), Linux (`.AppImage`).

- Downloads: https://github.com/maierwalter/northstar-wealth-releases/releases
  (betas are marked Pre-release, so `/releases/latest` does not work until a stable release exists)
- Update files: `https://maierwalter.github.io/northstar-wealth-releases/stable.json` and `beta.json`

### Assets for the site

- **Screenshots** (demo household, 2880×1800, light and dark):
  `https://maierwalter.github.io/northstar-wealth-releases/screenshots/<name>-<light|dark>.png`,
  where `<name>` is `dashboard`, `projections`, `goals`, `loans`, `pensions`, `cash-flow`,
  `check-ins`, `crisis-test` or `warnings`; plus `create-vault-light.png`.
- **Online demo** (read-only, the full app with the demo household, no install):
  https://maierwalter.github.io/northstar-wealth-releases/demo/
  ```html
  <iframe src="https://maierwalter.github.io/northstar-wealth-releases/demo/"
          title="Northstar Wealth demo" width="100%" height="800" loading="lazy"></iframe>
  ```
  It replays recorded answers: browsing, charts, scenarios, the recorded crisis tests and fixes
  work; saving anything, or a calculation that wasn't recorded, shows "The online demo can't
  change anything". Its date is frozen at 13 Dec 2026. About 3.5 MB to download.
- **Brand:** a gold four-pointed star mark; navy and ivory, with gold accents; Inter as the font.
  Light theme: ivory background, navy text. Dark theme: navy, gold accents.
  The website (version 2) keeps the star mark and the navy and gold, but uses Instrument Sans
  (SIL Open Font License), served from `site/assets/fonts/`.
- **Demo household:** clearly fake names ("Demo Adult A", "Demo Child", "Demo Bank"). Friendlier
  names would mean changing the app's demo data.

Both the screenshots and the demo are rebuilt from the main repo (`tools/screenshots/capture.mjs`,
`tools/demo/build.mjs`).

### Where things live

| Repo | Visibility | Holds |
|---|---|---|
| `maierwalter/northstar-wealth` | private | The app's source, its docs, and the scripts that build screenshots and the demo |
| `maierwalter/northstar-wealth-releases` | public | Installers (GitHub Releases), update files, screenshots and the demo (Pages) |
| `maierwalter/northstar-wealth-site` | public | This repo: the website and marketing work |

## Open questions for the strategy

- **Price and licence.** The plan says "distributed publicly for free"; there is no licence yet
  and the source is private. Free forever, free beta then paid, or donations?
- **Audience.** Romanian households only, or Romanians abroad as well? The rules are Romanian.
- **Language.** The app is in English; should the site be in Romanian, English, or both?
- **Domain.** Own domain for the site, or GitHub Pages for now?
- **Stable release.** When does the first stable version ship, and what must be true first
  (for example, signed installers)?
- **Trust.** How to show the privacy claims are real: open the source, an independent review, or
  a clear "what goes over the network" page?
- **Feedback and support.** Where do users report problems: GitHub issues, email, a form?
