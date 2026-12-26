// Single place to update the Android APK download URL whenever you publish a new release.
const APK_DOWNLOAD_URL = 'https://github.com/Flick-Works/Flick-A-Verse-Mobile/releases/latest';

document.querySelectorAll('.js-apk-link').forEach((el) => {
  el.setAttribute('href', APK_DOWNLOAD_URL);
});

// Interactive Bigg Boss non-sequential season picker inside Hero phone
const TOTAL = 20;
const watched = new Set([13, 19, 20]);
const heroGrid = document.getElementById('heroBbGrid');
const heroText = document.getElementById('heroBbText');
const heroBar = document.getElementById('heroBbBar');
const heroActiveLine = document.getElementById('heroActiveLine');

function renderHeroPicker() {
  if (!heroGrid || !heroText || !heroBar) return;
  const list = Array.from(watched).sort((a, b) => a - b);
  const pct = Math.round((list.length / TOTAL) * 100);
  heroText.textContent = `${list.length} of ${TOTAL} watched · ${pct}%`;
  heroBar.style.width = `${pct}%`;
  if (heroActiveLine) {
    heroActiveLine.textContent =
      list.length > 0
        ? `Season ${list[list.length - 1]} · Watched`
        : 'Tap any season to start';
  }

  heroGrid.innerHTML = '';
  for (let i = 11; i <= 20; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `p-chip${watched.has(i) ? ' on' : ''}`;
    btn.textContent = `S${i}`;
    btn.addEventListener('click', () => {
      if (watched.has(i)) watched.delete(i);
      else watched.add(i);
      renderHeroPicker();
    });
    heroGrid.appendChild(btn);
  }
}
renderHeroPicker();

// Copy Friend ID button inside stat card
const copyIdCard = document.getElementById('copyIdCard');
if (copyIdCard) {
  copyIdCard.addEventListener('click', () => {
    navigator.clipboard?.writeText('518673').catch(() => {});
    const old = copyIdCard.textContent;
    copyIdCard.textContent = 'COPIED!';
    window.setTimeout(() => {
      copyIdCard.textContent = old;
    }, 1500);
  });
}

// Big Screen / TV slide switcher
const tvDots = document.querySelectorAll('[data-tv-slide]');
const tvSlides = [
  document.getElementById('tv-slide-0'),
  document.getElementById('tv-slide-1'),
  document.getElementById('tv-slide-2'),
];
let currentTv = 0;

function showTvSlide(index) {
  currentTv = index;
  tvDots.forEach((d, i) => d.classList.toggle('active', i === index));
  tvSlides.forEach((s, i) => s && s.classList.toggle('active', i === index));
}

tvDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const idx = Number(dot.getAttribute('data-tv-slide'));
    showTvSlide(idx);
  });
});

window.setInterval(() => {
  showTvSlide((currentTv + 1) % tvSlides.length);
}, 5000);

// Horizontal carousel scroll buttons
document.querySelectorAll('[data-scroll-target]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-scroll-target');
    const dir = Number(btn.getAttribute('data-dir')) || 1;
    const el = document.getElementById(targetId);
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  });
});
