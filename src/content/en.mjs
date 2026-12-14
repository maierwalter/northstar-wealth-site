// English copy for the home page. Every claim must match docs/app-context.md and
// docs/strategy/decisions.md.
export default {
  lang: 'en',
  locale: 'en_GB',
  title: 'Northstar Wealth: family financial planning, on your own computer',
  description:
    'Salaries, loans, home, savings and pensions in one place, projected up to 30 years in three scenarios. Built for households in Romania. Your data stays encrypted on your computer.',
  skip: 'Skip to content',
  otherLang: { href: '../', label: 'RO', name: 'Română' },
  nav: { how: 'How it works', features: 'Features', privacy: 'Privacy', faq: 'FAQ', cta: 'Download' },

  hero: {
    badge: ['Beta', 'Free during the beta'],
    title: ['Your family’s finances.', 'Your computer.', 'Your control.'],
    sub: 'Northstar Wealth brings salaries, loans, your home, savings and pensions together in one place, and shows where your household is heading over the next 30 years. Your data stays encrypted on your computer.',
    cta: 'Download for Windows',
    demo: 'Try the demo',
    meta: 'Windows 10 and 11, 64-bit · Version {version} · Built for Romanian households',
    alt: 'The Northstar Wealth projections page: net worth in three scenarios, for a fictional household',
    float: ['Pessimistic case: savings run out in May 2031', 'Fix: save € 70 more a month until Dec 2028'],
    live: 'Live demo',
  },

  stats: [
    [14, 'pages, from today to retirement'],
    [3, 'scenarios, side by side'],
    [9, 'historical crises to test'],
    [30, 'years, projected month by month'],
  ],

  problem: {
    eyebrow: 'The problem',
    title: 'Every bank sees only one piece of your money.',
    lead: 'Salaries land in one account, the mortgage is with another bank, the private pension sits with a fund, and the house shows up nowhere. Nobody sees all of it, and nobody tells you whether you are on track.',
    after: 'Northstar puts every piece together in one picture of the household, and carries it forward in time.',
    chips: [
      ['Salaries', 'net from gross, CAS, CASS'],
      ['Loans', 'IRCC, ROBOR + margin'],
      ['Home and garage', 'value, rent'],
      ['Savings', 'in RON and EUR'],
      ['Investments', 'ETFs, shares'],
      ['Pillar 2', 'pension fund'],
      ['Pillar 3', 'deductible up to €400'],
      ['Child’s account', 'allowance, university'],
    ],
  },

  loop: {
    eyebrow: 'How it works',
    title: 'Enter it once. Then just check in.',
    lead: 'The first setup takes an evening. After that, a few minutes a month keep the plan current.',
    steps: [
      ['Enter', 'A guided setup walks through the household: income, loans, property, goals. Skip what you don’t have to hand.'],
      ['Project', 'Everything runs forward month by month, up to 30 years, in three scenarios.'],
      ['Test', 'See what a crisis would do: lost income, a market fall, or a crisis like 2009.'],
      ['Fix', 'Every warning comes with two to four fixes worked out from your own numbers.'],
      ['Check in', 'A few minutes a month update the balances and show whether you are on plan.'],
    ],
    back: 'The new figures feed back into the projection, so the plan is always current.',
  },

  future: {
    eyebrow: 'The future',
    title: 'See where today’s decisions lead.',
    lead: 'Northstar projects the household’s net worth month by month in three scenarios: pessimistic, base and optimistic. Planned events, from a new car to a child’s university, show on the chart.',
    checks: [
      'Over 5, 10, 20 or 30 years, or until retirement',
      'In euros of the time, or in today’s euros without inflation',
      'The month savings would run out, if they would',
      'Every assumption shows its source and date, and you can change it',
    ],
    chart: {
      label: 'Illustrative chart: the net worth of a fictional household in three scenarios over 30 years',
      years: ['Today', '2031', '2036', '2041', '2046', '2051', '2056'],
      lines: ['Optimistic', 'Base', 'Pessimistic'],
      events: ['New home', 'University'],
      legend: ['Base scenario', 'Pessimistic to optimistic', 'Event or goal'],
      note: 'Illustrative chart, not real figures.',
    },
  },

  tour: {
    eyebrow: 'What it does',
    title: 'Everything that matters for a family plan.',
    lead: 'Fourteen pages, from today’s figures to retirement. A few of them:',
    tabs: [
      ['dashboard', 'Dashboard', 'Net worth, debt, what is left this month, the plan status and the payments due in the next 30 days.'],
      ['projections', 'Projections', 'Three scenarios, month by month, with life events and goals marked on the chart.'],
      ['crisis-test', 'Crisis tests', 'A single shock, a full crisis, or one of nine historical crises from the 1973 oil shock to Romania 2009–12.'],
      ['warnings', 'Warnings and fixes', 'What is wrong, by when and by how much, with fixes you try side by side before changing anything.'],
      ['loans', 'Loans', 'Fixed, variable or fixed-then-variable rates, a repayment schedule and an early repayment simulator.'],
      ['pensions', 'Pensions', 'Pillar 1 under Law 360/2023 and the Pillar 2 and 3 funds, for each adult.'],
      ['goals', 'Goals', 'A child’s university, a home, an emergency fund: on track or how much is missing, and how much to set aside each month.'],
    ],
    alt: 'Screenshot of Northstar Wealth: {name}, with a fictional household',
  },

  romania: {
    eyebrow: 'Built for Romania',
    title: 'Romanian rules, calculated, not approximated.',
    lead: 'International apps don’t know what IRCC or Pillar 2 is. Northstar calculates them, and every rate and threshold shows its source and date. Any amount can be in RON or EUR; totals are in EUR at the BNR rate.',
    cards: [
      ['Salaries and tax', 'Net from gross with CAS, CASS, income tax and the personal deduction. The child allowance by age.', ['CAS 25%', 'CASS 10%', 'Personal deduction', 'Child allowance']],
      ['Loans', 'Fixed, variable or fixed-then-variable rates on IRCC, ROBOR or EURIBOR plus a margin.', ['IRCC', 'ROBOR 3M and 6M', 'EURIBOR', 'Early repayment']],
      ['Pensions', 'Pillar 1 points, the Pillar 2 and 3 funds, and a lump sum against a monthly payout.', ['Law 360/2023', 'Pillar 2', 'Pillar 3', 'CNPP guide']],
    ],
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'Your data never leaves home.',
    lead: 'Northstar runs on your computer. There is no cloud account, nothing is synced, and nothing tracks what you do in the app.',
    checks: [
      'The database is encrypted with SQLCipher; its key is protected by your password and by a separate recovery key.',
      'Backups stay encrypted.',
      'One button hides every amount on screen, for when you share your screen.',
      'The app makes only two requests to the internet, with no household data in them: BNR’s EUR/RON rate and the update check.',
    ],
    caution: 'Without the password or the recovery key, the data can’t be opened again. By anyone.',
    pc: 'Your computer · encrypted',
    vault: ['Income', 'Loans', 'Property', 'Savings', 'Pensions', 'Goals'],
    reqs: [
      ['BNR rate', 'curs.bnr.ro, at most once a day'],
      ['Updates', 'one small file, on opening'],
    ],
    nope: ['Cloud account', 'Sync', 'Ads', 'Tracking'],
  },

  demo: {
    eyebrow: 'Interactive demo',
    title: 'Try it on a fictional family.',
    lead: 'No account, no email, none of your numbers. Explore the real app with a made-up household: projections, crisis tests, warnings and fixes.',
    play: 'Start the demo',
    size: 'Runs in your browser · about 3.5 MB',
    note: 'The figures are illustrative. Nothing is saved in the demo.',
    open: 'Open in a new window',
    frameTitle: 'Northstar Wealth demo',
    alt: 'The Projections page of the demo',
  },

  honest: {
    eyebrow: 'Straight talk',
    title: 'What Northstar does, and what it doesn’t.',
    cards: [
      ['You enter the data by hand', 'It doesn’t connect to your bank. That’s deliberate: nobody gets access to your accounts. The first setup takes time, but you can skip whatever you don’t have.'],
      ['Estimates, not advice', 'The figures are estimates from your own data and assumptions. It isn’t financial advice; for important decisions, talk to a professional.'],
      ['Made for Windows', 'The app is made and tested on Windows 10 and 11. Mac and Linux versions exist, but nobody has tested them yet. Its rules are Romanian; its interface is in English.'],
      ['A free beta', 'It is a beta, free, with signed updates that install from inside the app. Your feedback helps make it better.'],
    ],
  },

  faq: {
    title: 'Questions',
    items: [
      ['Is my data safe?', 'Your data stays on your computer, in a database encrypted with SQLCipher. Its key is protected by your password and, separately, by a recovery key you see once. Encryption doesn’t remove every risk: keep the computer updated and the recovery key somewhere safe and offline.'],
      ['What if I forget my password?', 'Open your data with the recovery key from setup. Without the password and the key, nobody can recover the data, including us.'],
      ['Why doesn’t it connect to my bank?', 'So no third party gets access to your accounts, and the data never leaves your computer. You enter the balances once, then update them in a few minutes each month.'],
      ['How much does it cost?', 'Northstar is free during the beta.'],
      ['Why does Windows warn me when I install it?', 'The installer isn’t signed with a Microsoft certificate yet, so SmartScreen treats it as unknown. Choose “More info”, then “Run anyway”. Updates from inside the app are signed and verified before they install.'],
      ['Does it work on a Mac or on Linux?', 'There are versions for Macs (Apple silicon and Intel, macOS 11 or newer) and for 64-bit Linux, built from the same code as the Windows app. They are experimental: nobody has tested them yet. If you try one, tell us how it went.'],
      ['Is this financial advice?', 'No. Northstar is a planning tool: it shows estimates from your own numbers and assumptions. Rates and rules change; you find them in Settings, each with its source and date.'],
      ['Is it only for families with children?', 'No. It is made for two-adult households, with or without children, who want to see where they stand and where they are heading, together.'],
    ],
  },

  download: {
    eyebrow: 'Download',
    title: 'Start with the demo. Carry on with your family.',
    lead: 'Installing takes a minute. A first useful plan, an evening.',
    card: 'Choose your computer',
    ver: 'Version {version} · free during the beta',
    platforms: {
      windows: ['Windows', 'Windows 10 and 11, 64-bit · installer (.exe)'],
      macArm: ['Mac with Apple silicon', 'M1 or newer, macOS 11+ · disk image (.dmg)', 'Experimental'],
      macIntel: ['Mac with Intel', 'macOS 11+ · disk image (.dmg)', 'Experimental'],
      linux: ['Linux', '64-bit · AppImage', 'Experimental'],
    },
    notes: [
      'The Mac and Linux versions are built from the same code as the Windows one, but nobody has tested them yet.',
      'On a Mac, if it says Apple can’t check the app: open System Settings → Privacy & Security, and choose Open Anyway.',
      'On Linux, make the file executable (Properties → Permissions, or chmod +x), then open it.',
    ],
    all: 'Every version and its release notes are on {link}.',
    stepsTitle: 'After downloading',
    steps: [
      ['Run the installer.', 'If Windows warns you, choose “More info”, then “Run anyway”. On a Mac or Linux, see the notes next to the buttons.'],
      ['Choose a password', 'and write the recovery key down somewhere safe and offline.'],
      ['Try it with demo data', 'or fill in your household with the guide. You can skip anything.'],
      ['Make a backup', 'from Settings when the app reminds you.'],
    ],
  },

  footer: {
    tagline: 'Your family’s financial direction.',
    links: [['#demo', 'Demo'], ['{releases}', 'All versions'], ['#privacy', 'Privacy'], ['#faq', 'FAQ']],
    disclaimer:
      'Northstar Wealth is a personal planning tool. Everything it shows, including loan schedules, projections, tax and pension figures, is an estimate based on the data and assumptions you enter, not financial advice. Rates and legal references may be out of date; check them with a qualified professional before making financial decisions.',
  },
  ids: { how: 'how-it-works', features: 'features', privacy: 'privacy', demo: 'demo', faq: 'faq', download: 'download' },
};
