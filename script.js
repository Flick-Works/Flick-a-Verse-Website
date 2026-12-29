// Single place to update the Android APK download URL whenever you publish a new release.
const APK_DOWNLOAD_URL = 'https://github.com/Vansh-Patel31/Flick-A-Verse-Mobile/releases/latest';

document.querySelectorAll('.js-apk-link').forEach((el) => {
  el.setAttribute('href', APK_DOWNLOAD_URL);
});

// Real TVMaze official poster catalog
const SHOWS = [
  {
    title: 'Bigg Boss',
    cat: 'reality',
    badge: 'Reality',
    meta: '2010 · Colors · 18 seasons · Reality',
    detailMeta: 'Reality Show · S13, S19, S20 · 3 of 20 watched',
    rating: '6.8',
    pct: 15,
    status: 'Watching',
    poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/528/1320327.jpg',
  },
  {
    title: 'Dark',
    cat: 'series',
    badge: 'Series',
    meta: '2017 · Netflix · 3 seasons',
    detailMeta: 'Sci-Fi · 2017 · 3 of 3 seasons watched',
    rating: '8.2',
    pct: 100,
    status: 'Completed',
    poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/504/1262352.jpg',
  },
  {
    title: 'The Mentalist',
    cat: 'series',
    badge: 'Series',
    meta: '2008 · CBS · 7 seasons',
    detailMeta: 'Mystery · 2008 · 7 of 7 seasons watched',
    rating: '8.2',
    pct: 100,
    status: 'Completed',
    poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/0/1239.jpg',
  },
  {
    title: 'Prison Break',
    cat: 'series',
    badge: 'Series',
    meta: '2005 · FOX · 5 seasons',
    detailMeta: 'Thriller · 2005 · 3 of 5 seasons watched',
    rating: '8.2',
    pct: 60,
    status: 'Watching',
    poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/104/261034.jpg',
  },
  {
    title: 'Severance',
    cat: 'series',
    badge: 'Series',
    meta: '2022 · Apple TV+ · 2 seasons',
    detailMeta: 'Sci-Fi · 2022 · 1 of 2 seasons watched',
    rating: '7.7',
    pct: 50,
    status: 'Watching',
    poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/548/1371406.jpg',
  },
  {
    title: 'Lock Upp',
    cat: 'reality',
    badge: 'Reality',
    meta: '2022 · ALTBalaji · 2 seasons · Reality',
    detailMeta: 'Reality Show · S1, S2 · 2 of 2 watched',
    rating: '7.1',
    pct: 100,
    status: 'Completed',
    poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/630/1576331.jpg',
  },
  {
    title: 'Roadies',
    cat: 'reality',
    badge: 'Reality',
    meta: '2016 · MTV · 20 seasons · Reality',
    detailMeta: 'Reality Show · S19 · 1 of 20 watched',
    rating: '7.3',
    pct: 5,
    status: 'Watching',
    poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/206/516515.jpg',
  },
  {
    title: 'Breaking Bad',
    cat: 'series',
    badge: 'Series',
    meta: '2008 · AMC · 5 seasons',
    detailMeta: 'Crime · 2008 · 5 of 5 seasons watched',
    rating: '9.2',
    pct: 100,
    status: 'Completed',
    poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/501/1253519.jpg',
  },
  {
    title: 'The Family Man',
    cat: 'series',
    badge: 'Series',
    meta: '2019 · Prime Video · 3 seasons',
    detailMeta: 'Action · 2019 · 2 of 3 seasons watched',
    rating: '6.9',
    pct: 67,
    status: 'Watching',
    poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/599/1498893.jpg',
  },
];

// Mobile navigation menu
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// 1. Hero Real Poster Shelf + Ambient Backdrop Switcher
const HERO_PICKS = SHOWS.slice(0, 5);
let activeHero = 0;
let heroAutoPaused = false;
const heroShelf = document.getElementById('heroShelf');
const heroAmbient = document.getElementById('heroAmbient');
const hsbThumb = document.getElementById('hsbThumb');
const hsbTitle = document.getElementById('hsbTitle');
const hsbMeta = document.getElementById('hsbMeta');
const hsbPct = document.getElementById('hsbPct');
const hsbFill = document.getElementById('hsbFill');
const hsbStatus = document.getElementById('hsbStatus');

function renderHeroShelf() {
  if (!heroShelf) return;
  heroShelf.innerHTML = '';
  HERO_PICKS.forEach((s, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isDone = s.status === 'Completed';
    btn.className = `poster-card${idx === activeHero ? ' active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === activeHero));
    btn.innerHTML = `
      <img src="${s.poster}" alt="${s.title}" referrerpolicy="no-referrer" />
      <span class="pc-tag${s.cat === 'reality' ? ' reality' : ''}">${s.badge}</span>
      <div class="poster-card-scrim">
        <strong>${s.title}</strong>
        <span>${s.pct}% · ${s.status}</span>
      </div>
      <div class="pc-prog${isDone ? ' done' : ''}"><i style="width:${s.pct}%"></i></div>
    `;
    btn.addEventListener('click', () => {
      heroAutoPaused = true;
      activeHero = idx;
      renderHeroShelf();
    });
    heroShelf.appendChild(btn);
  });

  const cur = HERO_PICKS[activeHero];
  if (heroAmbient) heroAmbient.style.backgroundImage = `url('${cur.poster}')`;
  if (hsbThumb) {
    hsbThumb.src = cur.poster;
    hsbThumb.alt = cur.title;
  }
  if (hsbTitle) hsbTitle.textContent = cur.title;
  if (hsbMeta) hsbMeta.textContent = cur.detailMeta;
  if (hsbPct) hsbPct.textContent = `${cur.pct}%`;
  if (hsbFill) {
    hsbFill.style.width = `${cur.pct}%`;
    hsbFill.parentElement.classList.toggle('done', cur.status === 'Completed');
  }
  if (hsbStatus) {
    hsbStatus.textContent = cur.status;
    hsbStatus.classList.toggle('done', cur.status === 'Completed');
  }
}
renderHeroShelf();

if (heroShelf) {
  heroShelf.addEventListener('mouseenter', () => { heroAutoPaused = true; });
  heroShelf.addEventListener('mouseleave', () => { heroAutoPaused = false; });
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.setInterval(() => {
    if (!heroAutoPaused && HERO_PICKS.length > 1) {
      activeHero = (activeHero + 1) % HERO_PICKS.length;
      renderHeroShelf();
    }
  }, 5000);
}

// 2. Bento Cursor-Tracking Spotlight Border Effect (21st.dev Dot inspired)
document.querySelectorAll('.bento-tile').forEach((tile) => {
  tile.addEventListener('mousemove', (e) => {
    const rect = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    tile.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// 3. Interactive Bigg Boss Non-Sequential Season Picker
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

const bbSelectAll = document.getElementById('bbSelectAll');
const bbClear = document.getElementById('bbClear');
if (bbSelectAll) {
  bbSelectAll.addEventListener('click', () => {
    for (let i = 1; i <= TOTAL; i++) watched.add(i);
    renderBiggBoss();
  });
}
if (bbClear) {
  bbClear.addEventListener('click', () => {
    watched.clear();
    renderBiggBoss();
  });
}

// 4. Interactive TVMaze Search inside Bento (live API with instant fallback)
const tvInput = document.getElementById('tvmazeInput');
const tvResults = document.getElementById('tvmazeResults');
let searchTimer = null;

function renderSearchRows(list) {
  if (!tvResults) return;
  if (!list.length) {
    tvResults.innerHTML = `<div class="sr-row"><div class="sr-info"><small>No matching shows found.</small></div></div>`;
    return;
  }
  tvResults.innerHTML = list
    .slice(0, 4)
    .map(
      (s) => `
      <div class="sr-row">
        <img src="${s.poster}" alt="${s.title}" referrerpolicy="no-referrer" />
        <div class="sr-info">
          <strong>${s.title}</strong>
          <small>${s.meta}</small>
        </div>
        ${s.rating ? `<span class="sr-rate">★ ${s.rating}</span>` : ''}
      </div>`
    )
    .join('');
}

renderSearchRows(SHOWS.slice(0, 4));

if (tvInput) {
  tvInput.addEventListener('input', () => {
    const q = tvInput.value.trim();
    if (!q) {
      renderSearchRows(SHOWS.slice(0, 4));
      return;
    }
    const localMatches = SHOWS.filter(
      (s) => s.title.toLowerCase().includes(q.toLowerCase()) || s.meta.toLowerCase().includes(q.toLowerCase())
    );
    renderSearchRows(localMatches);

    if (searchTimer) window.clearTimeout(searchTimer);
    if (q.length >= 2) {
      searchTimer = window.setTimeout(async () => {
        try {
          const res = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`);
          if (!res.ok) return;
          const data = await res.json();
          const live = data
            .slice(0, 4)
            .map((r) => r.show)
            .filter((sh) => sh && sh.image && sh.image.medium)
            .map((sh) => ({
              title: sh.name,
              meta: [sh.premiered ? sh.premiered.slice(0, 4) : '', sh.network?.name || sh.webChannel?.name || 'TV Series'].filter(Boolean).join(' · '),
              rating: sh.rating?.average ?? '',
              poster: String(sh.image.medium).replace(/^http:/, 'https:'),
            }));
          if (live.length > 0 && tvInput.value.trim() === q) renderSearchRows(live);
        } catch {
          // keep local results on network error
        }
      }, 280);
    }
  });
}

// Quick-search chips for 1-click live TVMaze demo
document.querySelectorAll('[data-q]').forEach((chip) => {
  chip.addEventListener('click', () => {
    if (!tvInput) return;
    tvInput.value = chip.getAttribute('data-q') || '';
    tvInput.dispatchEvent(new Event('input'));
  });
});

// 5. Real Poster Wall Strip (duplicated for seamless loop)
const wallTrack = document.getElementById('wallTrack');
if (wallTrack) {
  const items = [...SHOWS, ...SHOWS];
  wallTrack.innerHTML = items
    .map(
      (s) => `
      <div class="wall-poster" data-wall-title="${s.title}" title="${s.title}">
        <img src="${s.poster}" alt="${s.title}" loading="lazy" referrerpolicy="no-referrer" />
        <div class="wall-caption">${s.title}</div>
      </div>`
    )
    .join('');

  wallTrack.querySelectorAll('.wall-poster').forEach((el) => {
    el.addEventListener('click', () => {
      const t = el.getAttribute('data-wall-title');
      const idx = HERO_PICKS.findIndex((p) => p.title === t);
      if (idx >= 0) {
        activeHero = idx;
        heroAutoPaused = true;
        renderHeroShelf();
        document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// 6. Copy Friend ID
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

// 7. Smooth Scroll-Reveal Animations across content sections (never hides footer)
const revealTargets = document.querySelectorAll(
  '.sec-head, .bento-tile, .wall-section, .install-left, .steps li, .faq-item, .closing-card'
);
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal');
    if (el.classList.contains('bento-tile') || el.matches('.steps li') || el.classList.contains('faq-item')) {
      el.style.setProperty('--delay', `${(idx % 4) * 65}ms`);
    }
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 0px 0px' }
  );
  revealTargets.forEach((el) => io.observe(el));

  // 8. Continuous scroll-linked (scrubbed) animations
  const prog = document.createElement('div');
  prog.className = 'scroll-progress';
  document.body.appendChild(prog);

  const heroTitleEl = document.querySelector('.hero-title');
  const heroShelfWrap = document.querySelector('.hero-shelf-wrap');
  const wallSection = document.querySelector('.wall-section');
  const wallTrackEl = document.getElementById('wallTrack');
  const topbarEl = document.querySelector('.topbar');

  let ticking = false;
  function updateScrollAnimations() {
    const y = window.scrollY || 0;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    prog.style.transform = `scaleX(${Math.min(1, y / max)})`;
    document.documentElement.style.setProperty('--scroll-y', `${Math.min(y, 900)}px`);

    if (topbarEl) {
      topbarEl.classList.toggle('scrolled', y > 24);
    }

    // Hero title glides up and softens as you scroll
    if (heroTitleEl) {
      const p = Math.min(1, y / 520);
      heroTitleEl.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
      heroTitleEl.style.opacity = `${Math.max(0.25, 1 - p * 0.72)}`;
    }

    // Hero poster shelf subtly lifts with 3D perspective on scroll
    if (heroShelfWrap) {
      const p = Math.min(1, y / 600);
      heroShelfWrap.style.transform = `perspective(1200px) rotateX(${(p * 6).toFixed(2)}deg) translate3d(0, ${(-y * 0.06).toFixed(1)}px, 0) scale(${(1 - p * 0.04).toFixed(3)})`;
    }

    // Poster wall horizontally scrubs as you scroll past it
    if (wallSection && wallTrackEl) {
      const rect = wallSection.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom > 0 && rect.top < vh) {
        const progress = (vh - rect.top) / (vh + rect.height);
        wallTrackEl.style.transform = `translate3d(${((progress - 0.5) * -140).toFixed(1)}px, 0, 0)`;
      }
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateScrollAnimations);
  }, { passive: true });
  updateScrollAnimations();
}
