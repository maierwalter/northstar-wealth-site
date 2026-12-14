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
const VERSION = '0.2.0-beta.3'; // shown until the page reads the newest version from the update file

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ver = (s) => esc(s).replace('{version}', `<b data-version>${VERSION}</b>`);

// Platform logos, filled with the text colour. Apple and Linux (Tux) are from Simple Icons
// (simpleicons.org, CC0); the Windows mark is drawn here.
const LOGOS = {
  windows: '<path d="M2 3.6 10.2 2.5v8.9H2Zm9.3-1.3L22 1v10.4H11.3ZM2 12.6h8.2v8.9L2 20.4Zm9.3 0H22V23l-10.7-1.4Z"/>',
  apple: '<path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>',
  linux: '<path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z"/>',
};
const logo = (name) => `<svg class="logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${LOGOS[name]}</svg>`;
// The installers, named as tools/release/manifest.mjs names them in the app repo. The page links
// to the newest beta once site.js has read beta.json; these links are the fallback.
const PLATFORMS = [
  { key: 'windows', logo: 'windows', file: 'windows-x64-setup.exe' },
  { key: 'macArm', logo: 'apple', file: 'macos-arm64.dmg' },
  { key: 'macIntel', logo: 'apple', file: 'macos-x64.dmg' },
  { key: 'linux', logo: 'linux', file: 'linux-x86_64.AppImage' },
];
const fileUrl = (file) => `${RELEASES}/download/v${VERSION}/Northstar-Wealth_${VERSION}_${file}`;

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
        <ul class="platforms">${PLATFORMS.map((p, i) => {
          const [name, detail, tag] = t.download.platforms[p.key];
          return `<li><a class="platform${i === 0 ? ' primary' : ''}" href="${fileUrl(p.file)}" data-file="${p.file}">${logo(p.logo)}<span class="pl-text"><b>${esc(name)}${tag ? ` <em>${esc(tag)}</em>` : ''}</b><small>${esc(detail)}</small></span>${icon('download')}</a></li>`;
        }).join('')}</ul>
        <ul class="pl-notes">${t.download.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
        <p class="fine">${esc(t.download.all).replace('{link}', releasesLink)}</p>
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
