// Single place to update the Android APK download URL whenever you publish a new release.
const APK_DOWNLOAD_URL = 'https://github.com/Flick-Works/Flick-A-Verse-Mobile/releases/latest';

document.querySelectorAll('.js-apk-link').forEach((el) => {
  el.setAttribute('href', APK_DOWNLOAD_URL);
});

// 1. Hero Interactive Poster Stage
const HERO_SHOWS = [
  {
    key: 'bigg-boss',
    title: 'Bigg Boss',
    initial: 'B',
    cat: 'Reality',
    sub: 'S13, S19, S20',
    meta: 'Reality Show · S13, S19, S20 · 3 of 20 watched',
    pct: 15,
    status: 'Watching',
    cls: 'pt-1',
  },
  {
    key: 'dark',
    title: 'Dark',
    initial: 'D',
    cat: 'Series',
    sub: 'S3 / 3',
    meta: 'Sci-Fi · 2017 · 3 of 3 seasons watched',
    pct: 100,
    status: 'Completed',
    cls: 'pt-2',
  },
  {
    key: 'lock-upp',
    title: 'Lock Upp',
    initial: 'L',
    cat: 'Reality',
    sub: 'S1, S2',
    meta: 'Reality Show · S1, S2 · 2 of 2 watched',
    pct: 100,
    status: 'Completed',
    cls: 'pt-3',
  },
  {
    key: 'prison-break',
    title: 'Prison Break',
    initial: 'P',
    cat: 'Series',
    sub: 'S3 / 5',
    meta: 'Crime · 2005 · 3 of 5 seasons watched',
    pct: 60,
    status: 'Watching',
    cls: 'pt-4',
  },
  {
    key: 'mentalist',
    title: 'The Mentalist',
    initial: 'M',
    cat: 'Series',
    sub: 'S7 / 7',
    meta: 'Mystery · 2008 · 7 of 7 seasons watched',
    pct: 100,
    status: 'Completed',
    cls: 'pt-5',
  },
];

let activeHero = 0;
const heroRow = document.getElementById('heroPosterRow');
const sdTitle = document.getElementById('sdTitle');
const sdMeta = document.getElementById('sdMeta');
const sdBar = document.getElementById('sdBar');
const sdStatus = document.getElementById('sdStatus');

function renderHeroStage() {
  if (!heroRow) return;
  heroRow.innerHTML = '';
  HERO_SHOWS.forEach((s, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isDone = s.status === 'Completed';
    btn.className = `p-tile ${s.cls}${idx === activeHero ? ' active' : ''}`;
    btn.innerHTML = `
      <span class="p-tile-cat">${s.cat}</span>
      <span class="p-tile-initial" aria-hidden="true">${s.initial}</span>
      <div class="p-tile-bottom">
        <span class="p-tile-name">${s.title}</span>
        <span class="p-tile-sub">${s.sub} · ${s.status}</span>
        <div class="p-tile-bar${isDone ? ' done' : ''}"><i style="width:${s.pct}%"></i></div>
      </div>
    `;
    btn.addEventListener('click', () => {
      activeHero = idx;
      renderHeroStage();
    });
    heroRow.appendChild(btn);
  });

  const cur = HERO_SHOWS[activeHero];
  if (sdTitle) sdTitle.textContent = cur.title;
  if (sdMeta) sdMeta.textContent = cur.meta;
  if (sdBar) {
    sdBar.style.width = `${cur.pct}%`;
    sdBar.parentElement.classList.toggle('done', cur.status === 'Completed');
  }
  if (sdStatus) {
    sdStatus.textContent = cur.status;
    sdStatus.classList.toggle('done', cur.status === 'Completed');
  }
}
renderHeroStage();

// 2. Interactive Bigg Boss Non-Sequential Season Picker
const TOTAL = 20;
const watched = new Set([13, 19, 20]);
const bbGrid = document.getElementById('bbGrid');
const bbText = document.getElementById('bbText');
const bbBar = document.getElementById('bbBar');
const bbBadge = document.getElementById('bbBadge');

function renderBiggBoss() {
  if (!bbGrid || !bbText || !bbBar || !bbBadge) return;
  const count = watched.size;
  const pct = Math.round((count / TOTAL) * 100);
  bbText.textContent = `${count} of ${TOTAL} watched · ${pct}%`;
  bbBar.style.width = `${pct}%`;

  const done = count >= TOTAL;
  bbBadge.textContent = done ? 'Completed' : count === 0 ? 'Plan to Watch' : 'Watching';
  bbBadge.classList.toggle('done', done);
  bbBar.parentElement.classList.toggle('done', done);

  bbGrid.innerHTML = '';
  for (let i = 1; i <= TOTAL; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pd-btn${watched.has(i) ? ' on' : ''}`;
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

// 3. Interactive TVMaze Lookup Demo
const SHOWS = [
  { title: 'Bigg Boss', meta: '2010 · Colors · 18 seasons · Reality', rating: '6.8' },
  { title: 'Prison Break', meta: '2005 · FOX · 5 seasons', rating: '8.4' },
  { title: 'Dark', meta: '2017 · Netflix · 3 seasons', rating: '8.7' },
  { title: 'The Mentalist', meta: '2008 · CBS · 7 seasons', rating: '8.2' },
  { title: 'Severance', meta: '2022 · Apple TV+ · 2 seasons', rating: '8.7' },
  { title: 'Roadies', meta: '2003 · MTV · 20 seasons · Reality', rating: '6.5' },
  { title: 'Lock Upp', meta: '2022 · ALTBalaji · 2 seasons · Reality', rating: '7.1' },
];
const lookupInput = document.getElementById('lookupInput');
const lookupList = document.getElementById('lookupList');

function renderLookup(q) {
  if (!lookupList) return;
  const query = (q || '').trim().toLowerCase();
  const matches = query
    ? SHOWS.filter((s) => s.title.toLowerCase().includes(query) || s.meta.toLowerCase().includes(query))
    : SHOWS.slice(0, 4);

  if (matches.length === 0) {
    lookupList.innerHTML = `<div class="lk-row"><small>No matching shows for "${query}"</small></div>`;
    return;
  }
  lookupList.innerHTML = matches
    .slice(0, 4)
    .map(
      (s) => `
      <div class="lk-row">
        <div>
          <strong>${s.title}</strong>
          <small>${s.meta}</small>
        </div>
        <span class="lk-rate">★ ${s.rating}</span>
      </div>`
    )
    .join('');
}
renderLookup('');
if (lookupInput) {
  lookupInput.addEventListener('input', () => renderLookup(lookupInput.value));
}

// 4. Copy Friend ID
const copyIdBtn = document.getElementById('copyIdBtn');
if (copyIdBtn) {
  copyIdBtn.addEventListener('click', () => {
    navigator.clipboard?.writeText('518673').catch(() => {});
    const old = copyIdBtn.textContent;
    copyIdBtn.textContent = 'Copied!';
    window.setTimeout(() => {
      copyIdBtn.textContent = old;
    }, 1500);
  });
}
