// Single place to update the Android APK download URL whenever you publish a new release.
const APK_DOWNLOAD_URL = 'https://github.com/Flick-Works/Flick-A-Verse-Mobile/releases/latest';

document.querySelectorAll('.js-apk-link').forEach((el) => {
  el.setAttribute('href', APK_DOWNLOAD_URL);
});

// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Interactive phone preview tabs (Reality Shows vs Series)
const segBtns = document.querySelectorAll('[data-preview-tab]');
const panes = {
  reality: document.getElementById('pane-reality'),
  series: document.getElementById('pane-series'),
};
segBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-preview-tab');
    segBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    Object.entries(panes).forEach(([key, pane]) => {
      if (pane) pane.classList.toggle('active', key === target);
    });
  });
});

// Interactive Bigg Boss non-sequential season picker demo inside phone mockup
const TOTAL_SEASONS = 20;
const watched = new Set([13, 19, 20]);
const bbGrid = document.getElementById('bbGrid');
const bbMeta = document.getElementById('bbMeta');
const bbBar = document.getElementById('bbBar');
const bbStatus = document.getElementById('bbStatus');

function renderBiggBoss() {
  if (!bbGrid || !bbMeta || !bbBar || !bbStatus) return;
  const count = watched.size;
  const pct = Math.round((count / TOTAL_SEASONS) * 100);
  bbMeta.textContent = `Watched ${count} of ${TOTAL_SEASONS} · ${pct}%`;
  bbBar.style.width = `${pct}%`;

  if (count >= TOTAL_SEASONS) {
    bbStatus.textContent = 'Completed';
    bbStatus.classList.add('done');
    bbBar.classList.add('done');
  } else {
    bbStatus.textContent = count === 0 ? 'Plan to Watch' : 'Watching';
    bbStatus.classList.remove('done');
    bbBar.classList.remove('done');
  }

  bbGrid.innerHTML = '';
  for (let i = 1; i <= TOTAL_SEASONS; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `demo-s-btn${watched.has(i) ? ' watched' : ''}`;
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

// Subtle scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}
