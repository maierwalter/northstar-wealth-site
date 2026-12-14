# Decisions and corrections

Things the strategy can't settle by itself: where the brief and the app disagree, and choices only
the owner can make. Each has a recommendation; the answer is recorded here and the deliverables
follow it.

## Corrections to the brief

These are facts about the app (checked in its code and README), not choices. All marketing copy
must use the corrected version.

| # | The brief says | What is true | Consequence |
|---|---|---|---|
| C1 | "The only current outbound request is used to retrieve BNR EUR/RON exchange rates." | The desktop app also **checks for updates**: on opening, and from Settings → Updates, it downloads one small file (`stable.json` or `beta.json`) from GitHub Pages. No household data is in that request, but GitHub sees the computer's IP address. | The privacy page, FAQ and every privacy claim name **two** requests: BNR rates and the update check. |
| C2 | "Current supported platform: Windows." | The release pipeline also builds and publishes macOS (Apple silicon and Intel) and Linux installers, and the releases page lists them. They have never been tested by a person. | See D1. |
| C3 | "Comparison of different saved plan versions." | You can keep several plan versions and choose which one is tracked, and compare **check-ins** against a plan. There is no side-by-side view of two plans. | Say "save plan versions and track your progress against them", not "compare plans". |
| C4 | The demo should let visitors "change household income", "change monthly savings", etc. | The online demo that exists replays answers recorded from a real server. Scenarios, horizons, the recorded crisis tests and the suggested fixes work; changing your own numbers does not, because projections are calculated on the server. | See D5. |
| C5 | "Demo household data is available." | It is, but the people are called "Demo Adult A", "Demo Child", "Demo Bank". The brief wants a realistic fictional Romanian household. | Product change in the main repo (see 10-product-readiness). |

## Open decisions

### D1 · Which platforms to offer

- **Why it matters:** the brief says Windows only; the releases page offers macOS and Linux too.
  Offering untested builds risks the first impression; hiding them wastes working builds.
- **Options:** (a) Windows only, and stop listing the others; (b) Windows on the website, macOS and
  Linux kept on the releases page marked "experimental, untested"; (c) test macOS and Linux and
  offer all three.
- **Recommendation:** (b). It costs nothing, keeps the website honest, and early macOS/Linux users
  can tell us whether it is worth supporting them.
- **Answer:** (b), decided 14 Dec 2026. The website offers Windows only; macOS and Linux stay on the releases page, marked "experimental, untested".
- **Changed, 14 Dec 2026:** the website now offers all four installers, each with its platform's logo. Windows comes first and is the only one called tested; macOS (Apple silicon, Intel) and Linux are labelled "Experimental", with a note that nobody has tested them yet and how to open them past macOS Gatekeeper or an AppImage's permissions. The FAQ answers "Does it work on a Mac or on Linux?" the same way.

### D2 · Brand, domain and where the downloads live

- **Why it matters:** the brief wants an independent brand, "not founder-led". Today every address
  shows a personal GitHub account (`maierwalter.github.io/...`, `github.com/maierwalter/...`).
  More importantly, **installed apps fetch updates from
  `maierwalter.github.io/northstar-wealth-releases/`**. Changing that address later strands every
  installed copy on its version. Today almost nobody has it installed, so now is the cheapest time.
- **Options:** (a) keep the GitHub addresses; (b) buy a domain, serve the site from it, and point
  the app's update check at an address on the same domain (e.g. `updates.<domain>`) in the next
  beta; (c) also move the repos to a GitHub organisation named after the product.
- **Recommendation:** (b) now, (c) optional. The domain costs about €10–15 a year, which breaks the
  €0 budget slightly but is the one cost that protects the brand and the update channel. Candidate
  names and their availability are checked in batch 1 (see the plan).
- **Answer:** (b), decided 14 Dec 2026. Buy a domain, serve the site from it, and move the app's update check to an address on it in the next beta. A GitHub organisation (c) is left for later.

**Domain availability, checked 14 Dec 2026** with the registries (ROTLD WHOIS for .ro, EURid
WHOIS for .eu, the .app registry's RDAP, Verisign's RDAP for .com):

| Domain | Status |
|---|---|
| `northstarwealth.ro` | free |
| `northstar-wealth.ro` | free |
| `northstarwealth.eu` | free |
| `northstarwealth.app` | free |
| `northstarwealth.com` | taken (since 2005) |
| `northstar-wealth.com` | taken |
| `northstar.ro` | taken (since 2024) |

If the name stays (see D10): `northstarwealth.ro` as the main address for a Romanian-first
launch, and `northstarwealth.eu` too if the EU plan is serious (about €10 a year each). Buying
is the owner's step; availability can change any day.

### D3 · Language of the site and of the app

- **Why it matters:** the brief is Romanian-first and asks for natural Romanian copy, but **the
  app's interface is English only**. A visitor won over in Romanian then downloads an app in
  English. For some of the audience that is fine; for others it ends the journey.
- **Options:** (a) the site in Romanian and English, saying clearly that the app is in English for
  now; (b) translate the app into Romanian before launch (every page, chart, warning and fix:
  weeks of work, and then every change in two languages); (c) English-only marketing.
- **Recommendation:** (a), and ask about it in every interview and usability test. Translate the app
  only if English turns out to stop people.
- **Answer:** (a), decided 14 Dec 2026. The site is in Romanian and English and says the app is in English for now. Interviews and usability tests ask whether that is a problem; the app is translated only if it is.

### D4 · Price during the soft launch

- **Why it matters:** pricing is undecided, and the app has no licence check or payment flow.
  Charging from day one would mean building that first, and it would make 50 real users harder to
  find.
- **Options:** (a) free during the soft launch, saying it is a free beta and that pricing comes
  later, with early users rewarded (e.g. free for life); (b) charge from day one; (c) donations
  only.
- **Recommendation:** (a). Learn willingness to pay from interviews and from the first users
  (04-pricing gives the scenarios and the validation plan), and build payment only once there is
  evidence.
- **Answer:** (a), decided 14 Dec 2026. Free during the soft launch, presented as a free beta, with a reward for early users. Payment is built only once willingness to pay is shown.

### D5 · How interactive the online demo should be

- **Why it matters:** the brief calls the demo the key step before download, and wants visitors to
  change numbers and see the effect. Only what the real app calculates may be shown.
- **Options:**
  - (a) **Guided tour on the existing demo.** A 3–5 minute walkthrough over the replayed app, with
    a few prepared choices (for example three savings levels, or early repayment on or off), each
    recorded from the real server. Low effort, always the real numbers, limited freedom.
  - (b) **The real calculations in the browser.** Run the server's logic in the page (its database
    in WebAssembly), so every input works. Full freedom, but a large piece of engineering with its
    own maintenance.
  - (c) **A separate simplified simulator.** It would drift from the real calculations, which the
    brief rules out.
- **Recommendation:** (a) for the launch; reconsider (b) once the demo's numbers show visitors
  want more.
- **Answer:** (a), decided 14 Dec 2026. A guided tour on the existing demo, with a few prepared choices recorded from the real server. Running the calculations in the browser is reconsidered after launch.

### D6 · How to measure installs and activation

- **Why it matters:** the brief wants installs, completed setups, saved plans and repeat use
  measured, and also no invasive tracking in the app. The app sends nothing about usage today, and
  privacy is the main promise.
- **Options:** (a) no tracking in the app; measure the website with privacy-friendly analytics,
  downloads from GitHub's download counts, and activation from voluntary feedback, short surveys
  and interviews, which is workable at 50 users; (b) an opt-in, anonymous "I finished setup" ping;
  (c) usage analytics in the app.
- **Recommendation:** (a). It keeps the privacy promise exactly as it is. Revisit (b) only past a
  few hundred users, and only as an explicit opt-in.
- **Answer:** (a), decided 14 Dec 2026. No tracking in the app. Privacy-friendly website analytics, GitHub download counts, voluntary feedback, surveys and interviews.

### D7 · Signed installers

- **Why it matters:** the installers aren't signed with a Microsoft certificate, so Windows
  SmartScreen warns "Windows protected your PC" and hides the Run button behind "More info". For a
  financial app from an unknown brand that is a serious trust and conversion problem, and the
  budget is €0.
- **Options:** (a) launch unsigned, with clear, friendly instructions and a page explaining why;
  (b) pay for signing before the public launch (the options and current prices are researched in
  batch 2; roughly €10 a month to a few hundred euros a year); (c) sign only after validation.
- **Recommendation:** (a) for the soft launch with the first users, whom we can support one by one;
  (b) before any wider promotion. The release pipeline was built so signing can be added with
  secrets only.
- **Answer:** (a) then (b), decided 14 Dec 2026. The soft launch is unsigned, with clear instructions; installers are signed before any wider promotion.

### D8 · Time available

- **Why it matters:** every effort estimate and the roadmap depend on it.
- **Question:** roughly how many hours a week can go into Northstar, and how should they split
  between the product and marketing?
- **Answer:** _assumed, to confirm_: about 5–8 hours a week, split roughly half product, half marketing. Effort estimates use this until the owner says otherwise.

### D9 · This repo is public

The strategy documents, including pricing scenarios and the risk register, can be read by anyone.
If any part should stay private, it can live in the private main repo instead
(`docs/marketing/`). **Answer:** _assumed, to confirm_: the strategy stays in this public repo, as the owner put the brief here. Anything sensitive (real figures, budgets, contacts) goes in the private main repo.

### D10 · Is the name safe to build on?

- **Why it matters:** "Northstar Wealth" is already used by several wealth-management firms in
  the US and UK [S1–S3], and a UK trade-mark application for NORTHSTAR in Class 9 (software) was
  published in May 2026 [S4]. None of this is known to block use in Romania, but a clash in the
  EU register (EUIPO) or the Romanian one (OSIM) for software (Class 9) or financial services
  (Class 36) could force a rename after launch. Search results will also be shared with those
  firms.
- **Options:** (a) keep the name after a register check; (b) keep it and register it as a trade
  mark in Romania or the EU (fees apply); (c) rename before launch, while it costs only the
  repos, the app name and the bundle identifier.
- **Recommendation:** first check the name for free in TMview (https://www.tmdn.org/tmview/),
  which covers EUIPO and OSIM, for "Northstar" in Classes 9 and 36; then (a) if it's clear, or
  (c) if there's a conflicting live mark. A lawyer's opinion belongs in the legal review (09). Hold
  off on buying the domain until this check is done.
- **Answer:** _open_
