// Northstar Wealth website: progressive enhancement only. Without this script every section still
// reads correctly; with it, things move. Everything honours prefers-reduced-motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const UPDATES = 'https://maierwalter.github.io/northstar-wealth-releases/beta.json';
const RELEASE_DOWNLOADS = 'https://github.com/maierwalter/northstar-wealth-releases/releases/download/';

// Header turns solid once the hero is scrolled past its top.
const header = $('.site-header');
const onScroll = () => header.classList.toggle('solid', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// A quiet sky behind the hero, and one bright north star.
const sky = $('.sky');
if (sky) {
  const north = document.createElement('b');
  north.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.7 6.2 3.5 9.9 12 12-8.5 2.1-11.3 5.8-12 12-.7-6.2-3.5-9.9-12-12C8.5 9.9 11.3 6.2 12 0Z"/></svg>';
  sky.append(north);
  if (!reduce) {
    for (let i = 0; i < 34; i++) {
      const s = document.createElement('i');
      s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 70}%;--d:${5 + Math.random() * 7}s;--delay:${-Math.random() * 10}s;--o:${0.2 + Math.random() * 0.45}`;
      sky.append(s);
    }
  }
}

// Reveal on scroll, once.
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      e.target.dispatchEvent(new CustomEvent('reveal'));
      io.unobserve(e.target);
    }
  },
  { threshold: 0.18, rootMargin: '0px 0px -40px 0px' },
);
$$('.reveal, [data-on-view]').forEach((el) => io.observe(el));

// The hero product turns to face the reader as the page scrolls; the big star drifts.
const frame = $('.frame');
const bigStar = $('.hero-star');
if (frame && !reduce) {
  let ticking = false;
  const tilt = () => {
    const p = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.6)));
    frame.style.setProperty('--ry', `${-12 * (1 - p)}deg`);
    frame.style.setProperty('--rx', `${4 * (1 - p)}deg`);
    bigStar?.style.setProperty('--sy', `${scrollY * 0.25}px`);
    bigStar?.style.setProperty('--sr', `${scrollY * 0.02}deg`);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(tilt); } }, { passive: true });
  tilt();
}

// Numbers count up when they come into view.
$$('[data-count]').forEach((el) => {
  const target = Number(el.dataset.count);
  const run = () => {
    if (reduce) return void (el.textContent = target);
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(target * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  el.addEventListener('reveal', run, { once: true });
});

// Scattered pieces of a household's money gather around the star.
const chips = $('.chips');
if (chips) {
  const items = $$('.chip', chips);
  const place = (gathered) => {
    const w = chips.clientWidth, h = chips.clientHeight;
    items.forEach((c, i) => {
      const [sx, sy, rot] = (c.dataset.scatter || '0,0,0').split(',').map(Number);
      // Gathered: two columns either side of the star, four cards each.
      const side = i % 2 ? 1 : -1, row = Math.floor(i / 2);
      const x = gathered ? side * Math.max(w * 0.31, 175) : (sx / 100) * w * 0.5;
      const y = gathered ? (row - 1.5) * 96 : (sy / 100) * h * 0.5;
      c.style.left = '50%';
      c.style.top = '50%';
      c.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${gathered ? 0 : rot}deg)`;
      c.style.transitionDelay = gathered ? `${i * 70}ms` : '0ms';
      // A thin line from each card to the star, drawn once they have gathered.
      const l = lines[i];
      l.setAttribute('x1', w / 2 + x); l.setAttribute('y1', h / 2 + y);
      l.setAttribute('x2', w / 2); l.setAttribute('y2', h / 2);
      l.style.setProperty('--ld', `${i * 90}ms`);
    });
    chips.classList.toggle('gathered', gathered);
  };
  const svg = $('.links', chips);
  const lines = items.map(() => svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'line')));
  place(reduce);
  if (reduce) chips.classList.add('linked');
  chips.addEventListener('reveal', () => setTimeout(() => {
    place(true);
    setTimeout(() => chips.classList.add('linked'), reduce ? 0 : 1500);
  }, reduce ? 0 : 400), { once: true });
  addEventListener('resize', () => place(chips.classList.contains('gathered')));
}

// The five-step loop fills as it scrolls through the screen.
const loop = $('.loop');
if (loop) {
  const steps = $$('.step', loop);
  const update = () => {
    const r = loop.getBoundingClientRect();
    const p = reduce ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (innerHeight * 0.55)));
    loop.style.setProperty('--p', p.toFixed(3));
    steps.forEach((s, i) => s.classList.toggle('on', p >= i / (steps.length - 1) - 0.02));
  };
  addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  update();
}

// The scenario chart draws itself in.
$$('.chart').forEach((chart) => {
  $$('.line', chart).forEach((p) => p.style.setProperty('--len', Math.ceil(p.getTotalLength())));
  chart.addEventListener('reveal', () => chart.classList.add('drawn'), { once: true });
  if (reduce) chart.classList.add('drawn');
});

// The feature tour: tabs that switch the screenshot, and advance by themselves until touched.
const tour = $('.tour');
if (tour) {
  const tabs = $$('[role="tab"]', tour);
  const shots = $$('.screens picture', tour);
  const dwell = 6000;
  let i = 0, timer = null, auto = !reduce;
  tour.style.setProperty('--dwell', `${dwell}ms`);
  const show = (n, focus = false) => {
    i = (n + tabs.length) % tabs.length;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    shots.forEach((s, k) => s.classList.toggle('on', k === i));
    $('.screens', tour).setAttribute('aria-labelledby', tabs[i].id);
    if (focus) tabs[i].focus();
    clearTimeout(timer);
    if (auto) timer = setTimeout(() => show(i + 1), dwell);
  };
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => { auto = false; tour.classList.add('paused'); show(k); });
    t.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); auto = false; tour.classList.add('paused'); show(i + d, true); }
    });
  });
  tour.addEventListener('mouseenter', () => { clearTimeout(timer); tour.classList.add('paused'); });
  tour.addEventListener('mouseleave', () => { if (auto) { tour.classList.remove('paused'); show(i); } });
  // Start cycling only once it is on screen.
  tour.addEventListener('reveal', () => show(0), { once: true });
  show(0);
  clearTimeout(timer);
}

// The online demo loads only when asked: it is a few megabytes.
$$('[data-demo]').forEach((box) => {
  $('.play', box)?.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = box.dataset.demo;
    f.title = box.dataset.title;
    f.loading = 'eager';
    $('.demo-view', box).append(f);
    $('.demo-poster', box).remove();
    $('.demo-start', box).remove();
    f.focus();
  });
});

// The download button points at the newest installer, read from the app's own update file.
(async () => {
  // Every installer sits in the same GitHub release as the Windows one, so the newest beta's
  // Windows URL gives the folder; the file names follow tools/release/manifest.mjs in the app repo.
  // Only a folder in the official releases repo is accepted: if the update file were ever
  // tampered with, the buttons keep their built-in links instead of pointing somewhere else.
  const links = $$('[data-file]');
  const versions = $$('[data-version]');
  if (!links.length) return;
  try {
    const res = await fetch(UPDATES, { cache: 'no-store' });
    const m = await res.json();
    const version = String(m.version ?? '');
    const dir = `${RELEASE_DOWNLOADS}v${version}/`;
    if (!/^\d+\.\d+\.\d+(-beta\.\d+)?$/.test(version)) return;
    if (m.platforms?.['windows-x86_64']?.url !== `${dir}Northstar-Wealth_${version}_windows-x64-setup.exe`) return;
    links.forEach((a) => { a.href = `${dir}Northstar-Wealth_${version}_${a.dataset.file}`; });
    versions.forEach((v) => { v.textContent = version; });
  } catch {
    // Offline or blocked: the links keep the version the page was built with.
  }
})();
