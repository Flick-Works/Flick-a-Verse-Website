// Single place to update the Android APK release link.
const APK_DOWNLOAD_URL = 'https://github.com/Flick-Works/Flick-A-Verse-Mobile/releases/latest';

document.querySelectorAll('.js-apk-link').forEach((el) => {
  el.setAttribute('href', APK_DOWNLOAD_URL);
});

// Mobile navigation
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Product window left-rail view switcher
const railButtons = document.querySelectorAll('[data-view]');
railButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.getAttribute('data-view');
    railButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.view-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.id === `view-${view}`);
    });
  });
});

// Live Reality Shows season toggle inside product frame
const TOTAL = 20;
const watched = new Set([13, 19, 20]);
const bbGrid = document.getElementById('bbGrid');
const bbMeta = document.getElementById('bbMeta');
const bbBar = document.getElementById('bbBar');
const bbStatus = document.getElementById('bbStatus');

function renderBiggBoss() {
  if (!bbGrid || !bbMeta || !bbBar || !bbStatus) return;
  const list = Array.from(watched).sort((a, b) => a - b);
  const count = list.length;
  const pct = Math.round((count / TOTAL) * 100);
  const summary = count > 0 ? list.slice(0, 5).map((n) => `S${n}`).join(', ') + (count > 5 ? ` +${count - 5}` : '') : 'none selected';
  bbMeta.textContent = `${count} of ${TOTAL} watched · ${pct}% · ${summary}`;
  bbBar.style.width = `${pct}%`;

  if (count >= TOTAL) {
    bbStatus.textContent = 'Completed';
    bbStatus.classList.add('done');
    bbBar.classList.add('done');
  } else {
    bbStatus.textContent = count === 0 ? 'Plan to Watch' : 'Watching';
    bbStatus.classList.remove('done');
    bbBar.classList.remove('done');
  }

  bbGrid.innerHTML = '';
  for (let i = 1; i <= TOTAL; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `s-btn${watched.has(i) ? ' watched' : ''}`;
    btn.textContent = `S${i}`;
    btn.setAttribute('aria-pressed', String(watched.has(i)));
    btn.addEventListener('click', () => {
      if (watched.has(i)) watched.delete(i);
      else watched.add(i);
      renderBiggBoss();
    });
    bbGrid.appendChild(btn);
  }
}
renderBiggBoss();

// Interactive TVMaze Lookup demo
const SHOW_CATALOG = [
  { title: 'Prison Break', meta: '2005 · FOX · 5 seasons', rating: '8.4' },
  { title: 'Dark', meta: '2017 · Netflix · 3 seasons', rating: '8.7' },
  { title: 'Bigg Boss', meta: '2010 · Colors · 18 seasons · Reality', rating: '6.8' },
  { title: 'The Mentalist', meta: '2008 · CBS · 7 seasons', rating: '8.2' },
  { title: 'Severance', meta: '2022 · Apple TV+ · 2 seasons', rating: '8.7' },
  { title: 'Lock Upp', meta: '2022 · ALTBalaji · 2 seasons · Reality', rating: '7.1' },
  { title: 'Roadies', meta: '2003 · MTV · 20 seasons · Reality', rating: '6.5' },
];
const demoSearch = document.getElementById('demoSearch');
const demoResults = document.getElementById('demoSearchResults');

function renderSearch(query) {
  if (!demoResults) return;
  const q = (query || '').trim().toLowerCase();
  const matches = q
    ? SHOW_CATALOG.filter((s) => s.title.toLowerCase().includes(q) || s.meta.toLowerCase().includes(q))
    : SHOW_CATALOG.slice(0, 5);
  if (matches.length === 0) {
    demoResults.innerHTML = `<div class="cmd-item"><span class="muted-val">No matches for "${q}"</span></div>`;
    return;
  }
  demoResults.innerHTML = matches
    .slice(0, 5)
    .map(
      (s) => `
      <div class="cmd-item">
        <strong>${s.title}</strong>
        <span class="cmd-meta mono">${s.meta}</span>
        <span class="ver-pill mono">${s.rating}</span>
      </div>`
    )
    .join('');
}
renderSearch(demoSearch ? demoSearch.value : '');
if (demoSearch) {
  demoSearch.addEventListener('input', () => renderSearch(demoSearch.value));
}

// Copy Friend ID button
const copyFriendBtn = document.getElementById('copyFriendBtn');
if (copyFriendBtn) {
  copyFriendBtn.addEventListener('click', () => {
    navigator.clipboard?.writeText('518673').catch(() => {});
    const old = copyFriendBtn.textContent;
    copyFriendBtn.textContent = 'Copied #518673';
    window.setTimeout(() => {
      copyFriendBtn.textContent = old;
    }, 1500);
  });
}
