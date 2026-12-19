// Northstar Wealth website: progressive enhancement only. Without this script every section still
// reads correctly and every link works. Everything honours prefers-reduced-motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = (s) => [...document.querySelectorAll(s)];
const UPDATES = 'https://maierwalter.github.io/northstar-wealth-releases/beta.json';
const RELEASE_DOWNLOADS = 'https://github.com/maierwalter/northstar-wealth-releases/releases/download/';

// Sections fade in once as they reach the screen.
if (reduce || !('IntersectionObserver' in window)) {
  $$('.reveal').forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );
  $$('.reveal').forEach((el) => io.observe(el));
}

// The download links point at the newest installers, read from the app's own update file.
(async () => {
  // Every installer sits in the same GitHub release as the Windows one, so the newest beta's
  // Windows URL gives the folder; the file names follow tools/release/manifest.mjs in the app repo.
  // Only a folder in the official releases repo is accepted: if the update file were ever
  // tampered with, the links keep their built-in addresses instead of pointing somewhere else.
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
