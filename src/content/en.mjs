// English copy for the home page (version 2). Written first; the Romanian page follows it.
// Every claim must match docs/app-context.md and docs/strategy/decisions.md. Every figure is
// from the demo household, as the screenshots in site/assets/shots/ and the online demo show it.
export default {
  lang: 'en',
  locale: 'en_GB',
  title: 'Northstar Wealth: see where your family is heading',
  description:
    'Salaries, mortgage, home, savings and pensions, carried 30 years forward in three scenarios, with crisis tests and fixes. For Romanian households. Your data stays encrypted on your computer.',
  skip: 'Skip to content',
  otherLang: { href: '../', label: 'RO', name: 'Română' },
  nav: { label: 'Main', how: 'How it works', privacy: 'Privacy', faq: 'Questions', download: 'Download' },

  hero: {
    title: 'See where your family is heading',
    sub: 'Your salaries, mortgage, home and pensions, carried 30 years forward in three scenarios. It runs on your computer, and your data stays encrypted there.',
    demo: 'Try the demo',
    download: 'Download for Windows',
    note: 'Free during the beta.',
    tag: 'Fictional demo household',
    alt: 'The Projections page: net worth over ten years in three scenarios for a fictional household. Pessimistic € 122,851, base € 280,373, optimistic € 407,824.',
  },

  pieces: {
    title: 'Every bank sees one piece of your money.',
    lead: 'The salaries land in one account, the mortgage is at another bank, Pillar 2 sits with a fund, and the home shows up nowhere. Nobody sees all of it, so nobody can tell you whether you are on track.',
    items: [
      ['Salaries', 'net from gross, with CAS and CASS'],
      ['The mortgage', 'IRCC or ROBOR plus a margin'],
      ['Your home', 'its value, and the rent if you let it'],
      ['Savings', 'in lei and in euro'],
      ['Pillars 2 and 3', 'your private pensions'],
      ['Your child’s account', 'and the child allowance'],
    ],
    after: 'Northstar puts them in one picture, in euro at the BNR rate. The demo household has € 182,151 of net worth today, and is on plan.',
    alt: 'The dashboard: “You are on plan.” Savings last to Dec 2036 in the base case and run out in May 2031 in the pessimistic one. Net worth € 182,151, total debt € 72,362, RON 2,162 left over this month, and two warnings to look at next.',
  },

  futures: {
    title: 'One household, three futures.',
    lead: 'Nobody knows what salaries, rates and markets will do. So Northstar runs your plan forward month by month three times, pessimistic, base and optimistic, and shows you the difference. The demo household’s net worth in December 2036:',
    scenarios: [
      ['Pessimistic', '€ 122,851', 'Savings run out in May 2031'],
      ['Base', '€ 280,373', 'Savings last throughout'],
      ['Optimistic', '€ 407,824', 'Savings last throughout'],
    ],
    goals: 'Each goal gets an answer in every scenario too. The child’s university fund is on track in the base case, and € 10,385 short in the pessimistic one.',
    alt: 'The Goals page: a university fund, a house build and the household’s savings, each on track or short in the pessimistic, base and optimistic cases.',
    note: 'Fictional demo household. Estimates, not financial advice.',
  },

  crisis: {
    title: 'Test the bad year before it comes.',
    lead: 'Choose a crisis: losing an income, a market fall, or one of nine real ones, such as Romania in 2009–12. Northstar replays it on your plan and shows how deep the hole gets and how long it lasts. One of the demo household’s saved tests:',
    facts: [
      ['€ 24,166', 'left in the emergency fund at its lowest, in June 2027. Eleven months of essential spending.'],
      ['61%', 'of income would go to loan payments at the worst point, against 27% without the crisis.', true],
      ['−€ 9,248', 'off net worth at the deepest point, 4.8% of it.', true],
    ],
    link: 'Open the crisis tests in the demo',
  },

  through: {
    title: 'Then it shows you a way through.',
    lead: 'Northstar checks your plan for eight warning signs, in the base and pessimistic cases. Each warning comes with two to four fixes worked out from your own numbers, and you try them side by side before you change anything. For the demo household, one small change is enough:',
    changes: [
      ['€ 70', 'more saved each month, until December 2028'],
      ['3 of 3', 'goals on track, instead of 2 of 3'],
      ['€ 831,241', 'net worth by December 2056 in the base case, € 3,218 more'],
    ],
    alt: 'A fix in the app: save € 70 a month more until December 2028. The warning goes away, and 3 of 3 goals are on track instead of 2.',
    note: 'The demo shows a fictional household. To plan with your own numbers, install the app. Estimates, not financial advice.',
  },

  privacy: {
    title: 'Your figures stay at home.',
    lead: 'Northstar runs on your own computer. There is no account, no cloud and no tracking.',
    points: [
      ['Encrypted on your computer', 'The database is encrypted with SQLCipher. Your password opens it, and so does a recovery key you are shown once.'],
      ['Two requests, no household data', 'The app asks the internet for two things only: BNR’s EUR/RON rate, and whether there is an update.'],
      ['Backups stay encrypted', 'One file, which you restore from Settings. Before every update, the app backs your data up first.'],
      ['One button hides every amount', 'For when you share your screen.'],
    ],
    caution: 'Without the password or the recovery key, nobody can open the data again. Not even us.',
  },

  beta: {
    title: 'What to know before you start.',
    items: [
      ['You enter the figures yourself', 'It doesn’t connect to your bank, on purpose: nobody gets access to your accounts. The first setup takes an evening, and you can skip whatever you don’t have to hand.'],
      ['Estimates, not advice', 'Everything it shows is worked out from your figures and assumptions. For important decisions, talk to a professional.'],
      ['Made for Windows, in English', 'It is made and tested on Windows 10 and 11. Mac and Linux versions exist, but nobody has tested them yet. Its rules are Romanian; its interface is in English for now.'],
      ['A free beta', 'Free while it is in beta. Updates are signed and install from inside the app.'],
    ],
    faqTitle: 'Questions',
    faq: [
      ['Is my data safe?', 'Your data stays on your computer, in a database encrypted with SQLCipher. Its key is protected by your password and, separately, by a recovery key you see once. Encryption doesn’t remove every risk: keep the computer updated and the recovery key somewhere safe and offline.'],
      ['What if I forget my password?', 'Open your data with the recovery key from setup. Without the password and the key, nobody can recover the data, including us.'],
      ['Why doesn’t it connect to my bank?', 'So no third party gets access to your accounts, and the data never leaves your computer. You enter the balances once, then update them in a few minutes each month.'],
      ['Why does Windows warn me when I install it?', 'The installer isn’t signed with a Microsoft certificate yet, so SmartScreen treats it as unknown. Choose “More info”, then “Run anyway”. Updates from inside the app are signed and verified before they install.'],
      ['Does it work on a Mac or on Linux?', 'There are versions for Macs (Apple silicon and Intel, macOS 11 or newer) and for 64-bit Linux, built from the same code as the Windows app. They are experimental: nobody has tested them yet. If you try one, tell us how it went.'],
      ['Is it only for families with children?', 'No. It is made for two-adult households, with or without children, who want to see where they stand and where they are heading, together.'],
    ],
  },

  download: {
    title: 'Start with the demo, then plan your own.',
    lead: 'The demo runs in your browser with a fictional household, and there is nothing to install. When you want your own numbers, install the app: it takes a minute, and a first useful plan takes an evening.',
    demo: 'Try the demo',
    demoNote: 'About 3.5 MB · nothing is saved',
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
      'On a Mac, if it says Apple can’t check the app, open System Settings, then Privacy & Security, and choose Open Anyway.',
      'On Linux, make the file executable (Properties, then Permissions, or chmod +x), then open it.',
    ],
    all: 'Every version and its release notes are on {link}.',
    stepsTitle: 'After downloading',
    steps: [
      ['Run the installer.', 'If Windows warns you, choose “More info”, then “Run anyway”.'],
      ['Choose a password', 'and write the recovery key down somewhere safe and offline.'],
      ['Try it with demo data', 'or fill in your household with the guide. You can skip anything.'],
      ['Make a backup', 'from Settings when the app reminds you.'],
    ],
  },

  footer: {
    tagline: 'Your family’s financial direction.',
    links: [['{demo}', 'Demo'], ['{releases}', 'All versions'], ['#privacy', 'Privacy'], ['#questions', 'Questions']],
    disclaimer:
      'Northstar Wealth is a personal planning tool. Everything it shows, including loan schedules, projections, tax and pension figures, is an estimate based on the data and assumptions you enter, not financial advice. Rates and legal references may be out of date; check them with a qualified professional before making financial decisions.',
  },
  ids: { how: 'how-it-works', privacy: 'privacy', faq: 'questions', download: 'download' },
};
