#!/usr/bin/env node
// Builds the static site: one page per language from one template.
// Usage: node src/build.mjs   (writes site/index.html and site/en/index.html)
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import ro from './content/ro.mjs';
import en from './content/en.mjs';

const root = resolve(import.meta.dirname, '..');
const RELEASES = 'https://github.com/maierwalter/northstar-wealth-releases/releases';
const DEMO = 'https://maierwalter.github.io/northstar-wealth-releases/demo/';
const VERSION = '0.2.0-beta.2'; // shown until the page reads the newest version from the update file

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ver = (s) => esc(s).replace('{version}', `<b data-version>${VERSION}</b>`);

const STAR_D = 'M12 0c.7 6.2 3.5 9.9 12 12-8.5 2.1-11.3 5.8-12 12-.7-6.2-3.5-9.9-12-12C8.5 9.9 11.3 6.2 12 0Z';
const STAR = `<path d="${STAR_D}"/>`;
const star = (cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${STAR}</svg>`;
// Stroke icons in the style of the app's (Lucide) icons.
const ICONS = {
  download: '<path d="M12 15V3"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  play: '<path d="M7 4v16l13-8Z" fill="currentColor" stroke="none"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  projections: '<path d="M3 3v18h18"/><path d="m7 15 4-4 4 3 5-7"/>',
  'crisis-test': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  warnings: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  loans: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  pensions: '<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/>',
  goals: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  bank: '<path d="M3 22h18"/><path d="M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/><path d="m12 2 8 5H4Z"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
const DOTS = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647', '#c9a227'];
// Where each chip starts, scattered: x%, y% of the half-width/height from the centre, and a tilt.
const SCATTER = ['-78,-82,-6', '70,-70,5', '-92,4,4', '88,10,-5', '-60,80,6', '40,86,-4', '-14,-96,3', '96,-30,-3', '12,94,5'];

const shot = (name, alt, { eager = false, cls = '', w = 1600, h = 1000 } = {}) =>
  `<picture${cls ? ` class="${cls}"` : ''}><source media="(prefers-color-scheme: dark)" srcset="{a}shots/${name}-dark.webp"><img src="{a}shots/${name}-light.webp" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;

// The illustrative scenario chart. Paths are drawn by hand; nothing here is real data.
function chart(c) {
  const opt = 'M40,230 C100,215 160,190 220,168 C245,160 262,152 280,170 C300,190 380,120 450,80 C500,52 545,34 580,24';
  const pessBack = 'L580,210 C545,214 500,220 450,228 C380,240 300,262 280,236 C262,208 245,211 220,214 C160,222 100,228 40,230 Z';
  const pess = 'M40,230 C100,228 160,222 220,214 C245,211 262,208 280,236 C300,262 380,240 450,228 C500,220 545,214 580,210';
  const base = 'M40,230 C100,222 160,205 220,190 C245,184 262,178 280,205 C300,232 380,175 450,140 C500,115 545,92 580,78';
  const xs = [40, 130, 220, 310, 400, 490, 580];
  return `<figure class="chart reveal" data-on-view style="--rd:.1s">
  <svg viewBox="0 0 600 312" role="img" aria-label="${esc(c.label)}">
    <g class="grid">${[40, 103, 166, 229].map((y) => `<line x1="40" x2="580" y1="${y}" y2="${y}"/>`).join('')}</g>
    <path class="band" d="${opt} ${pessBack}"/>
    <path class="opt" d="${opt}"/><path class="pess" d="${pess}"/>
    <path class="line base" d="${base}"/>
    <circle class="ev" cx="262" cy="181" r="6" style="--ed:1.3s"/><text class="lbl" x="262" y="165" text-anchor="middle">${esc(c.events[0])}</text>
    <rect class="ev" x="444" y="134" width="12" height="12" transform="rotate(45 450 140)" style="--ed:1.8s"/><text class="lbl" x="450" y="122" text-anchor="middle">${esc(c.events[1])}</text>
    <text class="lbl" x="578" y="14" text-anchor="end">${esc(c.lines[0])}</text>
    <text class="lbl" x="578" y="68" text-anchor="end">${esc(c.lines[1])}</text>
    <text class="lbl" x="578" y="202" text-anchor="end">${esc(c.lines[2])}</text>
    <g class="axis">${xs.map((x, i) => `<text x="${x}" y="300" text-anchor="middle">${esc(c.years[i])}</text>`).join('')}</g>
  </svg>
  <figcaption class="chart-legend"><span><i></i>${esc(c.legend[0])}</span><span><i class="d"></i>${esc(c.legend[1])}</span><span><i class="o"></i>${esc(c.legend[2])}</span><span>${esc(c.note)}</span></figcaption>
</figure>`;
}

function page(t, a) {
  const id = t.ids;
  const releasesLink = `<a href="${RELEASES}">GitHub</a>`;
  const html = `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<meta name="theme-color" content="#0b1f3a">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:image" content="{a}shots/detail-projections-light.webp">
<link rel="alternate" hreflang="${t.lang}" href="./">
<link rel="alternate" hreflang="${t.otherLang.label.toLowerCase()}" href="${t.otherLang.href}">
<link rel="icon" href="{a}favicon.svg" type="image/svg+xml">
<link rel="preload" href="{a}fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{a}fonts/source-serif-4-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{a}site.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>

<header class="site-header">
  <div class="wrap nav">
    <a class="brand" href="./" aria-label="Northstar Wealth">${star()}<b>Northstar</b><span>Wealth</span></a>
    <nav class="nav-links" aria-label="${esc(t.nav.features)}">
      <a href="#${id.how}">${esc(t.nav.how)}</a>
      <a href="#${id.features}">${esc(t.nav.features)}</a>
      <a href="#${id.privacy}">${esc(t.nav.privacy)}</a>
      <a href="#${id.faq}">${esc(t.nav.faq)}</a>
    </nav>
    <a class="lang" href="${t.otherLang.href}" hreflang="${t.otherLang.label.toLowerCase()}" lang="${t.otherLang.label.toLowerCase()}" aria-label="${esc(t.otherLang.name)}">${t.otherLang.label}</a>
    <a class="btn btn-gold" href="#${id.download}">${icon('download')}<span>${esc(t.nav.cta)}</span></a>
  </div>
</header>

<main id="main">
<section class="hero">
  <div class="sky" aria-hidden="true"></div>
  <svg class="hero-star" viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR_D}"/></svg>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="badge reveal"><em>${esc(t.hero.badge[0])}</em>${esc(t.hero.badge[1])}</p>
      <h1>${t.hero.title.map((l, i) => `<span class="word reveal" style="--rd:${0.1 + i * 0.12}s">${i === 2 ? `<span class="gold">${esc(l)}</span>` : esc(l)}</span>`).join('<br>')}</h1>
      <p class="sub reveal" style="--rd:.45s">${esc(t.hero.sub)}</p>
      <div class="ctas reveal" style="--rd:.55s">
        <a class="btn btn-gold" href="#${id.download}">${icon('download')}${esc(t.hero.cta)}</a>
        <a class="btn btn-ghost" href="#${id.demo}">${icon('play')}${esc(t.hero.demo)}</a>
      </div>
      <p class="meta reveal" style="--rd:.65s">${ver(t.hero.meta)}</p>
    </div>
    <div class="stage">
      <div class="glow" aria-hidden="true"></div>
      <div class="frame">
        <div class="frame-bar" aria-hidden="true"><i></i><i></i><i></i></div>
        <img src="{a}shots/detail-projections-light.webp" alt="${esc(t.hero.alt)}" width="1440" height="900" fetchpriority="high">
      </div>
      <div class="float-card" aria-hidden="true">${icon('warnings')}<div><b>${esc(t.hero.float[0])}</b><span>${esc(t.hero.float[1])}</span></div></div>
    </div>
  </div>
  <div class="wrap hero-stats">
    ${t.stats.map(([n, l], i) => `<p class="reveal" style="--rd:${0.7 + i * 0.08}s"><b data-count="${n}" data-on-view>${n}</b><span>${esc(l)}</span></p>`).join('\n    ')}
  </div>
</section>

<section>
  <div class="wrap scatter">
    <div>
      <p class="eyebrow reveal">${esc(t.problem.eyebrow)}</p>
      <h2 class="reveal">${esc(t.problem.title)}</h2>
      <p class="lead reveal">${esc(t.problem.lead)}</p>
      <p class="lead reveal"><strong>${esc(t.problem.after)}</strong></p>
    </div>
    <div class="chips" data-on-view aria-hidden="true">
      <svg class="links"></svg>
      <div class="core">${star()}</div>
      ${t.problem.chips.map(([n, s], i) => `<div class="chip" data-scatter="${SCATTER[i]}"><span class="dot" style="background:${DOTS[i]}"></span><div>${esc(n)}<small>${esc(s)}</small></div></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section id="${id.how}" class="band">
  <div class="wrap head-split">
    <div><p class="eyebrow reveal">${esc(t.loop.eyebrow)}</p>
    <h2 class="reveal">${esc(t.loop.title)}</h2></div>
    <p class="lead reveal">${esc(t.loop.lead)}</p>
  </div>
  <div class="wrap">
    <ol class="loop" role="list">
      ${t.loop.steps.map(([h, p], i) => `<li class="step reveal" style="--rd:${i * 0.08}s"><span class="n">${i + 1}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join('\n      ')}
    </ol>
    <p class="loop-back reveal">${icon('repeat')} ${esc(t.loop.back)}</p>
  </div>
</section>

<section class="future">
  <div class="wrap head-split">
    <div><p class="eyebrow reveal">${esc(t.future.eyebrow)}</p>
    <h2 class="reveal">${esc(t.future.title)}</h2></div>
    <p class="lead reveal">${esc(t.future.lead)}</p>
  </div>
  <div class="wrap future-chart">
    ${chart(t.future.chart)}
    <ul class="checks checks-row">${t.future.checks.map((c, i) => `<li class="reveal" style="--rd:${i * 0.08}s">${icon('check')}<span>${esc(c)}</span></li>`).join('')}</ul>
  </div>
</section>

<section id="${id.features}">
  <div class="wrap head-split">
    <div><p class="eyebrow reveal">${esc(t.tour.eyebrow)}</p>
    <h2 class="reveal">${esc(t.tour.title)}</h2></div>
    <p class="lead reveal">${esc(t.tour.lead)}</p>
  </div>
  <div class="wrap tour reveal" data-on-view>
    <div class="tabs" role="tablist" aria-orientation="vertical">
      ${t.tour.tabs.map(([k, h, p], i) => `<button class="tab" role="tab" id="tab-${k}" aria-controls="screens" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="th">${icon(k)}${esc(h)}</span><p>${esc(p)}</p><span class="bar"></span></button>`).join('\n      ')}
    </div>
    <div class="screens" id="screens" role="tabpanel" aria-labelledby="tab-${t.tour.tabs[0][0]}">
      ${t.tour.tabs.map(([k, h], i) => shot(`detail-${k}`, t.tour.alt.replace('{name}', h), { cls: i === 0 ? 'on' : '', w: 1440, h: 900 })).join('\n      ')}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap head-split">
    <div><p class="eyebrow reveal">${esc(t.romania.eyebrow)}</p>
    <h2 class="reveal">${esc(t.romania.title)}</h2></div>
    <p class="lead reveal">${esc(t.romania.lead)}</p>
  </div>
  <div class="wrap ro-grid">
    ${t.romania.cards.map(([h, p, tags], i) => `<article class="card reveal" style="--rd:${i * 0.1}s"><div class="ico">${icon(['wallet', 'bank', 'pensions'][i])}</div><h3>${esc(h)}</h3><p>${esc(p)}</p><p class="tags">${tags.map(esc).join(' · ')}</p></article>`).join('\n    ')}
  </div>
</section>

<section id="${id.privacy}">
  <div class="wrap privacy">
    <div>
      <p class="eyebrow reveal">${esc(t.privacy.eyebrow)}</p>
      <h2 class="reveal">${esc(t.privacy.title)}</h2>
      <p class="lead reveal">${esc(t.privacy.lead)}</p>
      <ul class="checks">${t.privacy.checks.map((c, i) => `<li class="reveal" style="--rd:${i * 0.08}s">${icon('check')}<span>${esc(c)}</span></li>`).join('')}</ul>
      <p class="fine reveal" style="margin-top:20px">${icon('info').replace('<svg', '<svg style="width:16px;height:16px;vertical-align:-3px"')} ${esc(t.privacy.caution)}</p>
    </div>
    <div class="flow reveal" style="--rd:.15s" aria-hidden="true">
      <div class="pc">
        <span class="lock">${icon('lock')}${esc(t.privacy.pc)}</span>
        <div class="vault">${t.privacy.vault.map((v) => `<span>${esc(v)}</span>`).join('')}</div>
      </div>
      <div class="wire">${t.privacy.reqs.map(([h, s]) => `<div class="req"><b>${esc(h)}</b>${esc(s)}</div>`).join('')}</div>
      <div class="nope">${t.privacy.nope.map((n) => `<span>${esc(n)}</span>`).join('')}</div>
    </div>
  </div>
</section>

<section id="${id.demo}" class="demo">
  <div class="wrap center">
    <p class="eyebrow reveal">${esc(t.demo.eyebrow)}</p>
    <h2 class="reveal">${esc(t.demo.title)}</h2>
    <p class="lead reveal">${esc(t.demo.lead)}</p>
  </div>
  <div class="wrap">
    <div class="demo-box reveal" data-demo="${DEMO}" data-title="${esc(t.demo.frameTitle)}">
      <div class="demo-view">
        <span class="live"><i></i>${esc(t.hero.live)}</span>
        <div class="demo-poster">${shot('projections', t.demo.alt)}</div>
        <div class="demo-start">
          <button class="play" type="button" aria-label="${esc(t.demo.play)}">${icon('play')}</button>
          <strong>${esc(t.demo.play)}</strong>
          <span>${esc(t.demo.size)}</span>
        </div>
      </div>
      <div class="demo-note"><span>${esc(t.demo.note)}</span><a href="${DEMO}" target="_blank" rel="noopener">${esc(t.demo.open)} ↗</a></div>
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap">
    <p class="eyebrow reveal">${esc(t.honest.eyebrow)}</p>
    <h2 class="reveal">${esc(t.honest.title)}</h2>
  </div>
  <div class="wrap honest">
    ${t.honest.cards.map(([h, p], i) => `<article class="card reveal" style="--rd:${(i % 2) * 0.1}s"><h3>${icon(['hand', 'info', 'monitor', 'gift'][i])}${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n    ')}
  </div>
</section>

<section id="${id.faq}" class="band">
  <div class="wrap faq-grid">
  <h2 class="reveal">${esc(t.faq.title)}</h2>
  <div class="faq">
    ${t.faq.items.map(([q, a], i) => `<details class="reveal"${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n    ')}
  </div>
  </div>
</section>

<section id="${id.download}" class="download">
  <div class="wrap center">
    <p class="eyebrow reveal">${esc(t.download.eyebrow)}</p>
    <h2 class="reveal">${esc(t.download.title)}</h2>
    <p class="lead reveal">${esc(t.download.lead)}</p>
  </div>
  <div class="wrap">
    <div class="dl-card reveal">
      <div class="dl-main">
        <h3>${esc(t.download.card)}</h3>
        <p class="ver">${ver(t.download.ver)}</p>
        <a class="btn btn-gold" href="${RELEASES}" data-download>${icon('download')}${esc(t.download.button)}</a>
        <p class="fine" style="margin-top:18px">${esc(t.download.all).replace('{link}', releasesLink)}</p>
      </div>
      <div class="dl-steps">
        <h3>${esc(t.download.stepsTitle)}</h3>
        <ol>${t.download.steps.map(([b, s]) => `<li><span><b>${esc(b)}</b> ${esc(s)}</span></li>`).join('')}</ol>
      </div>
    </div>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <div class="foot">
      <div><a class="brand" href="./">${star()}<b>Northstar</b><span>Wealth</span></a><p style="margin:10px 0 0">${esc(t.footer.tagline)}</p></div>
      <nav aria-label="Footer">${t.footer.links.map(([h, l]) => `<a href="${h === '{releases}' ? RELEASES : h}">${esc(l)}</a>`).join('')}</nav>
    </div>
    <p class="disclaimer">${esc(t.footer.disclaimer)}</p>
    <p>© 2026 Northstar Wealth</p>
  </div>
</footer>
<script src="{a}site.js" type="module"></script>
</body>
</html>
`;
  return html.replaceAll('{a}', a);
}

for (const [t, out, assets] of [
  [ro, 'site/index.html', 'assets/'],
  [en, 'site/en/index.html', '../assets/'],
]) {
  const file = join(root, out);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(t, assets));
  console.log(`wrote ${out}`);
}
