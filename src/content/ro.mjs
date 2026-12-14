// Romanian copy for the home page. Written in Romanian, not translated: have a native speaker
// read it before launch. Every claim must match docs/app-context.md and docs/strategy/decisions.md.
export default {
  lang: 'ro',
  locale: 'ro_RO',
  title: 'Northstar Wealth: planificarea financiară a familiei, pe calculatorul tău',
  description:
    'Salarii, credite, casă, economii și pensii într-un singur loc, proiectate până la 30 de ani în trei scenarii. Pentru gospodăriile din România. Datele rămân criptate pe calculatorul tău.',
  skip: 'Sari la conținut',
  otherLang: { href: 'en/', label: 'EN', name: 'English' },
  nav: { how: 'Cum funcționează', features: 'Funcții', privacy: 'Confidențialitate', faq: 'Întrebări', cta: 'Descarcă' },

  hero: {
    badge: ['Beta', 'Gratuit în perioada de beta'],
    title: ['Banii familiei.', 'Pe calculatorul tău.', 'Sub controlul tău.'],
    sub: 'Northstar Wealth adună salariile, creditele, casa, economiile și pensiile într-un singur loc și îți arată încotro se îndreaptă gospodăria în următorii 30 de ani. Datele rămân criptate pe calculatorul tău.',
    cta: 'Descarcă pentru Windows',
    demo: 'Încearcă demo-ul',
    meta: 'Windows 10 și 11, 64-bit · Versiunea {version} · Interfața aplicației este în engleză',
    alt: 'Pagina de proiecții din Northstar Wealth: averea netă în trei scenarii, pentru o gospodărie fictivă',
    float: ['Scenariul pesimist: economiile se termină în mai 2031', 'Soluție: încă 70 € pe lună până în decembrie 2028'],
    live: 'Demo live',
  },

  stats: [
    [14, 'pagini, de azi până la pensie'],
    [3, 'scenarii, unul lângă altul'],
    [9, 'crize istorice de testat'],
    [30, 'de ani, proiectați lună de lună'],
  ],

  problem: {
    eyebrow: 'Problema',
    title: 'Fiecare bancă vede doar o bucată din banii voștri.',
    lead: 'Salariile intră într-un cont, creditul e la altă bancă, pensia privată la un fond, iar casa nu apare nicăieri. Nimeni nu vede tot și nimeni nu vă spune dacă sunteți pe drumul bun.',
    after: 'Northstar pune toate piesele laolaltă, într-o singură imagine a gospodăriei, și o duce mai departe în timp.',
    chips: [
      ['Salarii', 'net din brut, CAS, CASS'],
      ['Credite', 'IRCC, ROBOR + marjă'],
      ['Casa și garajul', 'valoare, chirie'],
      ['Economii', 'în lei și în euro'],
      ['Investiții', 'ETF-uri, acțiuni'],
      ['Pilonul II', 'fondul de pensii'],
      ['Pilonul III', 'deductibil până la 400 €'],
      ['Contul copilului', 'alocație, facultate'],
    ],
  },

  loop: {
    eyebrow: 'Cum funcționează',
    title: 'Introduci o dată. Apoi doar verifici.',
    lead: 'Prima configurare durează o seară. După aceea, câteva minute pe lună țin planul la zi.',
    steps: [
      ['Introduci', 'Un ghid te duce prin gospodărie: venituri, credite, proprietăți, obiective. Ce nu ai la îndemână, sari.'],
      ['Proiectezi', 'Totul merge înainte lună de lună, până la 30 de ani, în trei scenarii.'],
      ['Testezi', 'Vezi ce ar face o criză: o pierdere de venit, o scădere a bursei sau o criză ca în 2009.'],
      ['Corectezi', 'Fiecare avertisment vine cu două până la patru soluții calculate din cifrele tale.'],
      ['Revii lunar', 'Un check-in de câteva minute actualizează soldurile și arată dacă ești pe plan.'],
    ],
    back: 'Cifrele noi intră înapoi în proiecție, așa că planul rămâne mereu la zi.',
  },

  future: {
    eyebrow: 'Viitorul',
    title: 'Vezi unde vă duc deciziile de azi.',
    lead: 'Northstar proiectează averea netă a gospodăriei lună de lună, în trei scenarii: pesimist, de bază și optimist. Evenimentele planificate, de la o mașină nouă la facultatea copilului, apar pe grafic.',
    checks: [
      'Peste 5, 10, 20 sau 30 de ani, ori până la pensie',
      'În euro de atunci sau în euro de azi, fără inflație',
      'Luna în care s-ar termina economiile, dacă s-ar termina',
      'Fiecare ipoteză are sursa și data ei, și o poți schimba',
    ],
    chart: {
      label: 'Grafic ilustrativ: averea netă a unei gospodării fictive, în trei scenarii, pe 30 de ani',
      years: ['Azi', '2031', '2036', '2041', '2046', '2051', '2056'],
      lines: ['Optimist', 'Bază', 'Pesimist'],
      events: ['Casa nouă', 'Facultatea'],
      legend: ['Scenariul de bază', 'Pesimist – optimist', 'Eveniment sau obiectiv'],
      note: 'Grafic ilustrativ, nu cifre reale.',
    },
  },

  tour: {
    eyebrow: 'Ce face',
    title: 'Tot ce contează pentru planul familiei.',
    lead: 'Paisprezece pagini, de la cifrele de azi la pensie. Câteva dintre ele:',
    tabs: [
      ['dashboard', 'Panou de control', 'Averea netă, datoriile, ce rămâne luna aceasta, statusul planului și plățile din următoarele 30 de zile.'],
      ['projections', 'Proiecții', 'Trei scenarii, lună de lună, cu evenimentele de viață și obiectivele marcate pe grafic.'],
      ['crisis-test', 'Teste de criză', 'Un șoc izolat, o criză completă sau una din nouă crize istorice, de la șocul petrolului din 1973 la România 2009–2012.'],
      ['warnings', 'Avertismente și soluții', 'Ce nu merge, până când și cu cât, plus soluții pe care le încerci una lângă alta înainte să schimbi ceva.'],
      ['loans', 'Credite', 'Dobândă fixă, variabilă sau fixă apoi variabilă, grafic de rambursare și simulator de rambursare anticipată.'],
      ['pensions', 'Pensii', 'Pilonul I după Legea 360/2023 și fondurile din Pilonii II și III, pentru fiecare adult.'],
      ['goals', 'Obiective', 'Facultatea copilului, o casă, un fond de siguranță: pe drumul bun sau cât lipsește, și cât să pui deoparte lunar.'],
    ],
    alt: 'Captură din Northstar Wealth: {name}, cu o gospodărie fictivă',
  },

  romania: {
    eyebrow: 'Făcut pentru România',
    title: 'Reguli românești, calculate, nu aproximate.',
    lead: 'Aplicațiile internaționale nu știu ce e IRCC sau Pilonul II. Northstar le are în calcule, iar fiecare rată și prag își arată sursa și data. Orice sumă poate fi în lei sau în euro; totalurile sunt în euro, la cursul BNR.',
    cards: [
      ['Salarii și taxe', 'Net din brut, cu CAS, CASS, impozit și deducerea personală. Alocația copiilor, după vârstă.', ['CAS 25%', 'CASS 10%', 'Deducere personală', 'Alocație']],
      ['Credite', 'Dobânzi fixe, variabile sau fixe apoi variabile, pe IRCC, ROBOR sau EURIBOR plus marjă.', ['IRCC', 'ROBOR 3M și 6M', 'EURIBOR', 'Rambursare anticipată']],
      ['Pensii', 'Punctajul din Pilonul I, fondurile din Pilonii II și III, plata integrală sau lunară.', ['Legea 360/2023', 'Pilonul II', 'Pilonul III', 'Ghid CNPP']],
    ],
  },

  privacy: {
    eyebrow: 'Confidențialitate',
    title: 'Datele voastre nu pleacă de acasă.',
    lead: 'Northstar rulează pe calculatorul tău. Nu are cont în cloud, nu sincronizează nimic și nu urmărește ce faci în aplicație.',
    checks: [
      'Baza de date e criptată cu SQLCipher; cheia e protejată de parola ta și de o cheie de recuperare separată.',
      'Copiile de siguranță rămân criptate.',
      'Un buton ascunde toate sumele de pe ecran, când îți partajezi ecranul.',
      'Aplicația face doar două cereri pe internet, fără date despre gospodărie: cursul EUR/RON de la BNR și verificarea actualizărilor.',
    ],
    caution: 'Fără parolă sau fără cheia de recuperare, datele nu mai pot fi deschise. De nimeni.',
    pc: 'Calculatorul tău · criptat',
    vault: ['Venituri', 'Credite', 'Proprietăți', 'Economii', 'Pensii', 'Obiective'],
    reqs: [
      ['Curs BNR', 'curs.bnr.ro, cel mult o dată pe zi'],
      ['Actualizări', 'un fișier mic, la pornire'],
    ],
    nope: ['Cont în cloud', 'Sincronizare', 'Reclame', 'Urmărire'],
  },

  demo: {
    eyebrow: 'Demo interactiv',
    title: 'Încearcă-l pe o familie fictivă.',
    lead: 'Fără cont, fără e-mail, fără cifrele tale. Explorează aplicația adevărată cu o gospodărie inventată: proiecții, teste de criză, avertismente și soluții.',
    play: 'Pornește demo-ul',
    size: 'Rulează în browser · aproximativ 3,5 MB',
    note: 'Cifrele sunt ilustrative. În demo nu se salvează nimic.',
    open: 'Deschide într-o fereastră nouă',
    frameTitle: 'Demo Northstar Wealth',
    alt: 'Pagina de proiecții din demo',
  },

  honest: {
    eyebrow: 'Pe față',
    title: 'Ce face și ce nu face Northstar.',
    cards: [
      ['Introduci datele de mână', 'Nu se conectează la bancă. E o alegere: nu dai nimănui acces la conturi. Prima configurare durează, dar ghidul te lasă să sari peste ce nu ai.'],
      ['Estimări, nu sfaturi', 'Cifrele sunt estimări pe baza datelor și ipotezelor tale. Nu e consultanță financiară; pentru decizii importante, vorbește cu un specialist.'],
      ['Făcută pentru Windows', 'Aplicația este făcută și testată pe Windows 10 și 11. Există și versiuni pentru Mac și Linux, dar nu le-a testat încă nimeni. Interfața este în engleză, deocamdată.'],
      ['Beta gratuit', 'E o versiune beta, gratuită, cu actualizări semnate care se instalează din aplicație. Părerea ta ne ajută să o facem mai bună.'],
    ],
  },

  faq: {
    title: 'Întrebări frecvente',
    items: [
      ['Sunt datele mele în siguranță?', 'Datele stau doar pe calculatorul tău, într-o bază de date criptată cu SQLCipher. Cheia e protejată de parola ta și, separat, de o cheie de recuperare pe care o primești o singură dată. Criptarea nu elimină orice risc: ține calculatorul actualizat și păstrează cheia de recuperare într-un loc sigur, offline.'],
      ['Ce se întâmplă dacă îmi uit parola?', 'Deschizi datele cu cheia de recuperare primită la configurare. Fără parolă și fără cheie, datele nu pot fi recuperate de nimeni, nici de noi.'],
      ['De ce nu se conectează la bancă?', 'Ca să nu dai acces la conturi unei terțe părți și ca datele să nu plece de pe calculator. Introduci soldurile o dată, apoi le actualizezi lunar, în câteva minute.'],
      ['Cât costă?', 'În perioada de beta, Northstar e gratuit.'],
      ['De ce mă avertizează Windows la instalare?', 'Instalatorul nu e încă semnat cu un certificat Microsoft, așa că SmartScreen îl tratează ca necunoscut. Alege „Mai multe informații”, apoi „Rulați oricum”. Actualizările din aplicație sunt semnate și verificate înainte de instalare.'],
      ['Merge pe Mac sau pe Linux?', 'Există versiuni pentru Mac (Apple silicon și Intel, macOS 11 sau mai nou) și pentru Linux pe 64 de biți, făcute din același cod ca aplicația pentru Windows. Sunt experimentale: nu le-a testat încă nimeni. Dacă încerci una, spune-ne cum a mers.'],
      ['Este consultanță financiară?', 'Nu. Northstar e un instrument de planificare: arată estimări pe baza cifrelor și ipotezelor tale. Ratele și regulile se schimbă; le găsești în Setări, fiecare cu sursa și data ei.'],
      ['E doar pentru familii cu copii?', 'Nu. E gândit pentru gospodării cu doi adulți, cu sau fără copii, care vor să-și vadă împreună situația de azi și drumul înainte.'],
    ],
  },

  download: {
    eyebrow: 'Descarcă',
    title: 'Începe cu demo-ul. Continuă cu familia ta.',
    lead: 'Instalarea durează un minut. Primul plan util, o seară.',
    card: 'Alege-ți calculatorul',
    ver: 'Versiunea {version} · gratuit în beta',
    platforms: {
      windows: ['Windows', 'Windows 10 și 11, 64-bit · instalator (.exe)'],
      macArm: ['Mac cu Apple silicon', 'M1 sau mai nou, macOS 11+ · imagine disc (.dmg)', 'Experimental'],
      macIntel: ['Mac cu Intel', 'macOS 11+ · imagine disc (.dmg)', 'Experimental'],
      linux: ['Linux', '64-bit · AppImage', 'Experimental'],
    },
    notes: [
      'Versiunile pentru Mac și Linux sunt făcute din același cod ca cea pentru Windows, dar nu le-a testat încă nimeni.',
      'Pe Mac, dacă îți spune că Apple nu poate verifica aplicația: deschide Configurări sistem → Confidențialitate și securitate și alege „Deschide oricum”.',
      'Pe Linux, fă fișierul executabil (Proprietăți → Permisiuni sau chmod +x), apoi deschide-l.',
    ],
    all: 'Toate versiunile și notele de lansare sunt pe {link}.',
    stepsTitle: 'După descărcare',
    steps: [
      ['Pornește instalatorul.', 'Dacă Windows te avertizează, alege „Mai multe informații”, apoi „Rulați oricum”. Pe Mac sau Linux, vezi notele de lângă butoane.'],
      ['Alege o parolă', 'și notează cheia de recuperare într-un loc sigur, offline.'],
      ['Încearcă cu date demo', 'sau completează gospodăria cu ghidul. Poți sări peste orice.'],
      ['Fă o copie de siguranță', 'din Setări, când aplicația îți amintește.'],
    ],
  },

  footer: {
    tagline: 'Direcția financiară a familiei tale.',
    links: [['#demo', 'Demo'], ['{releases}', 'Toate versiunile'], ['#confidentialitate', 'Confidențialitate'], ['#intrebari', 'Întrebări']],
    disclaimer:
      'Northstar Wealth este un instrument de planificare personală. Tot ce afișează, inclusiv graficele de rambursare, proiecțiile, taxele și pensiile, sunt estimări bazate pe datele și ipotezele introduse de tine, nu consultanță financiară. Ratele și referințele legale pot fi depășite; verifică-le cu un specialist înainte de a lua decizii financiare.',
  },
  ids: { how: 'cum-functioneaza', features: 'functii', privacy: 'confidentialitate', demo: 'demo', faq: 'intrebari', download: 'descarca' },
};
