// Romanian copy for the home page (version 2), adapted from the English page and from v1's
// Romanian wording. Have a native speaker read it before launch. Every claim must match
// docs/app-context.md and docs/strategy/decisions.md; every figure is the demo household's.
// Amounts follow Romanian usage: 122.851 €.
export default {
  lang: 'ro',
  locale: 'ro_RO',
  title: 'Northstar Wealth: vezi încotro se îndreaptă familia ta',
  description:
    'Salarii, credit, casă, economii și pensii, proiectate 30 de ani înainte în trei scenarii, cu teste de criză și soluții. Pentru gospodăriile din România. Datele rămân criptate pe calculatorul tău.',
  skip: 'Sari la conținut',
  otherLang: { href: 'en/', label: 'EN', name: 'English' },
  nav: { label: 'Principal', how: 'Cum funcționează', privacy: 'Confidențialitate', faq: 'Întrebări', download: 'Descarcă' },

  hero: {
    title: 'Vezi încotro se îndreaptă familia ta',
    sub: 'Salariile, creditul, casa și pensiile voastre, proiectate 30 de ani înainte în trei scenarii. Totul rulează pe calculatorul tău, iar datele rămân criptate acolo.',
    demo: 'Încearcă demo-ul',
    download: 'Descarcă pentru Windows',
    note: 'Gratuit în perioada de beta.',
    tag: 'Gospodărie demo, fictivă',
    alt: 'Pagina de proiecții: averea netă pe zece ani, în trei scenarii, pentru o gospodărie fictivă. Pesimist 122.851 €, de bază 280.373 €, optimist 407.824 €.',
  },

  pieces: {
    title: 'Fiecare bancă vede doar o parte.',
    lead: 'Salariile intră într-un cont, creditul e la altă bancă, Pilonul II stă la un fond, iar casa nu apare nicăieri. Nimeni nu vede tot, așa că nimeni nu vă poate spune dacă sunteți pe drumul bun.',
    items: [
      ['Salariile', 'net din brut, cu CAS și CASS'],
      ['Creditul ipotecar', 'IRCC sau ROBOR plus marjă'],
      ['Casa', 'valoarea ei și chiria, dacă o închiriezi'],
      ['Economiile', 'în lei și în euro'],
      ['Pilonii II și III', 'pensiile private'],
      ['Contul copilului', 'și alocația'],
    ],
    after: 'Northstar le pune într-o singură imagine, în euro la cursul BNR. Gospodăria demo are azi o avere netă de 182.151 € și e pe plan.',
    alt: 'Panoul de control arată că gospodăria e pe plan: economiile ajung până în decembrie 2036 în scenariul de bază și se termină în mai 2031 în cel pesimist. Avere netă 182.151 €, datorii totale 72.362 €, 2.162 lei rămași luna aceasta și două avertismente de verificat.',
  },

  futures: {
    title: 'O gospodărie, trei viitoruri.',
    lead: 'Nimeni nu știe ce vor face salariile, dobânzile și bursele. De aceea Northstar duce planul înainte lună de lună de trei ori, pesimist, de bază și optimist, și îți arată diferența. Averea netă a gospodăriei demo în decembrie 2036:',
    scenarios: [
      ['Pesimist', '122.851 €', 'Economiile se termină în mai 2031'],
      ['De bază', '280.373 €', 'Economiile ajung până la capăt'],
      ['Optimist', '407.824 €', 'Economiile ajung până la capăt'],
    ],
    goals: 'Fiecare obiectiv primește un răspuns în fiecare scenariu. Fondul pentru facultatea copilului e pe drumul bun în scenariul de bază și are un minus de 10.385 € în cel pesimist.',
    alt: 'Pagina de obiective: facultatea copilului, construcția unei case și economiile gospodăriei, fiecare pe drumul bun sau cu un minus în scenariile pesimist, de bază și optimist.',
    note: 'Gospodărie demo, fictivă. Estimări, nu consultanță financiară.',
  },

  crisis: {
    title: 'Testează anul greu înainte să vină.',
    lead: 'Alegi o criză: pierderea unui venit, o scădere a bursei sau una din nouă crize reale, cum a fost România în 2009–2012. Northstar o aplică planului tău și îți arată cât de adâncă e groapa și cât durează. Unul dintre testele salvate ale gospodăriei demo:',
    facts: [
      ['24.166 €', 'rămân în fondul de urgență în punctul cel mai de jos, în iunie 2027. Unsprezece luni de cheltuieli esențiale.'],
      ['61%', 'din venit ar merge la rate în cel mai rău moment, față de 27% fără criză.', true],
      ['−9.248 €', 'din averea netă în punctul cel mai adânc, adică 4,8%.', true],
    ],
    link: 'Deschide testele de criză în demo',
  },

  through: {
    title: 'Apoi îți arată o cale de ieșire.',
    lead: 'Northstar verifică planul după opt semnale de avertizare, în scenariile de bază și pesimist. Fiecare avertisment vine cu două până la patru soluții calculate din cifrele tale, pe care le încerci una lângă alta înainte să schimbi ceva. Pentru gospodăria demo, o schimbare mică e de ajuns:',
    changes: [
      ['70 €', 'economisiți în plus în fiecare lună, până în decembrie 2028'],
      ['3 din 3', 'obiective pe drumul bun, în loc de 2 din 3'],
      ['831.241 €', 'avere netă în decembrie 2056 în scenariul de bază, cu 3.218 € mai mult'],
    ],
    alt: 'O soluție în aplicație: economisești 70 € pe lună în plus până în decembrie 2028. Avertismentul dispare, iar 3 din 3 obiective sunt pe drumul bun, în loc de 2.',
    note: 'Demo-ul arată o gospodărie fictivă. Ca să planifici cu cifrele tale, instalează aplicația. Estimări, nu consultanță financiară.',
  },

  privacy: {
    title: 'Cifrele voastre rămân acasă.',
    lead: 'Northstar rulează pe calculatorul tău. Nu are cont, nu are cloud și nu urmărește nimic.',
    points: [
      ['Criptat pe calculatorul tău', 'Baza de date e criptată cu SQLCipher. O deschide parola ta, dar și o cheie de recuperare pe care o vezi o singură dată.'],
      ['Două cereri, fără date despre gospodărie', 'Aplicația cere de pe internet doar două lucruri: cursul EUR/RON de la BNR și dacă există o actualizare.'],
      ['Copiile de siguranță rămân criptate', 'Un singur fișier, pe care îl restaurezi din Setări. Înainte de fiecare actualizare, aplicația face întâi o copie a datelor.'],
      ['Un buton ascunde toate sumele', 'Pentru când îți partajezi ecranul.'],
    ],
    caution: 'Fără parolă sau fără cheia de recuperare, datele nu mai pot fi deschise de nimeni. Nici de noi.',
  },

  beta: {
    title: 'Ce e bine să știi înainte să începi.',
    items: [
      ['Introduci cifrele singur', 'Nu se conectează la bancă, intenționat: nimeni nu primește acces la conturile tale. Prima configurare durează o seară și poți sări peste ce nu ai la îndemână.'],
      ['Estimări, nu sfaturi', 'Tot ce arată e calculat din cifrele și ipotezele tale. Pentru decizii importante, vorbește cu un specialist.'],
      ['Făcută pentru Windows, în engleză', 'Aplicația e făcută și testată pe Windows 10 și 11. Există și versiuni pentru Mac și Linux, dar nu le-a testat încă nimeni. Regulile sunt românești; interfața e în engleză, deocamdată.'],
      ['Un beta gratuit', 'Gratuită cât timp e în beta. Actualizările sunt semnate și se instalează din aplicație.'],
    ],
    faqTitle: 'Întrebări frecvente',
    faq: [
      ['Sunt datele mele în siguranță?', 'Datele stau doar pe calculatorul tău, într-o bază de date criptată cu SQLCipher. Cheia e protejată de parola ta și, separat, de o cheie de recuperare pe care o primești o singură dată. Criptarea nu elimină orice risc: ține calculatorul actualizat și păstrează cheia de recuperare într-un loc sigur, offline.'],
      ['Ce se întâmplă dacă îmi uit parola?', 'Deschizi datele cu cheia de recuperare primită la configurare. Fără parolă și fără cheie, datele nu pot fi recuperate de nimeni, nici de noi.'],
      ['De ce nu se conectează la bancă?', 'Ca să nu dai acces la conturi unei terțe părți și ca datele să nu plece de pe calculator. Introduci soldurile o dată, apoi le actualizezi lunar, în câteva minute.'],
      ['De ce mă avertizează Windows la instalare?', 'Instalatorul nu e încă semnat cu un certificat Microsoft, așa că SmartScreen îl tratează ca necunoscut. Alege „Mai multe informații”, apoi „Rulați oricum”. Actualizările din aplicație sunt semnate și verificate înainte de instalare.'],
      ['Merge pe Mac sau pe Linux?', 'Există versiuni pentru Mac (Apple silicon și Intel, macOS 11 sau mai nou) și pentru Linux pe 64 de biți, făcute din același cod ca aplicația pentru Windows. Sunt experimentale: nu le-a testat încă nimeni. Dacă încerci una, spune-ne cum a mers.'],
      ['E doar pentru familii cu copii?', 'Nu. E gândit pentru gospodării cu doi adulți, cu sau fără copii, care vor să-și vadă împreună situația de azi și drumul înainte.'],
    ],
  },

  download: {
    title: 'Începe cu demo-ul, apoi fă-ți planul tău.',
    lead: 'Demo-ul rulează în browser, cu o gospodărie fictivă, și nu instalezi nimic. Când vrei cifrele tale, instalează aplicația: durează un minut, iar un prim plan util, o seară.',
    demo: 'Încearcă demo-ul',
    demoNote: 'Aproximativ 3,5 MB · nu se salvează nimic',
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
      'Pe Mac, dacă îți spune că Apple nu poate verifica aplicația, deschide Configurări sistem, apoi Confidențialitate și securitate, și alege „Deschide oricum”.',
      'Pe Linux, fă fișierul executabil (Proprietăți, apoi Permisiuni, sau chmod +x), apoi deschide-l.',
    ],
    all: 'Toate versiunile și notele de lansare sunt pe {link}.',
    stepsTitle: 'După descărcare',
    steps: [
      ['Pornește instalatorul.', 'Dacă Windows te avertizează, alege „Mai multe informații”, apoi „Rulați oricum”.'],
      ['Alege o parolă', 'și notează cheia de recuperare într-un loc sigur, offline.'],
      ['Încearcă cu date demo', 'sau completează gospodăria cu ghidul. Poți sări peste orice.'],
      ['Fă o copie de siguranță', 'din Setări, când aplicația îți amintește.'],
    ],
  },

  footer: {
    tagline: 'Direcția financiară a familiei tale.',
    links: [['{demo}', 'Demo'], ['{releases}', 'Toate versiunile'], ['#confidentialitate', 'Confidențialitate'], ['#intrebari', 'Întrebări']],
    disclaimer:
      'Northstar Wealth este un instrument de planificare personală. Tot ce afișează, inclusiv graficele de rambursare, proiecțiile, taxele și pensiile, sunt estimări bazate pe datele și ipotezele introduse de tine, nu consultanță financiară. Ratele și referințele legale pot fi depășite; verifică-le cu un specialist înainte de a lua decizii financiare.',
  },
  ids: { how: 'cum-functioneaza', privacy: 'confidentialitate', faq: 'intrebari', download: 'descarca' },
};
