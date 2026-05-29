/* ============================================================
   FORT CRAZYPANTS — main.js
   Engine only. All content lives in theme.js.
   ============================================================ */
'use strict';

const rand    = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max + 1));

/* ============================================================
   APPLY THEME
   Reads THEME (theme.js), writes CSS vars + DOM content.
   ============================================================ */
function applyTheme() {
  if (typeof THEME === 'undefined') return;

  const root = document.documentElement;
  const c    = THEME.colors;

  root.style.setProperty('--navy',        c.sky);
  root.style.setProperty('--navy-mid',    c.skyMid);
  root.style.setProperty('--pink',        c.primary);
  root.style.setProperty('--pink-light',  c.primaryLight);
  root.style.setProperty('--pink-pale',   c.primaryPale);
  root.style.setProperty('--neon',        c.accent);
  root.style.setProperty('--gold',        c.glow);
  root.style.setProperty('--cream',       c.surface);
  root.style.setProperty('--coral',       c.secondary);
  root.style.setProperty('--text-dark',   c.sky);
  root.style.setProperty('--text-mid',    c.skyMid);

  document.querySelectorAll('[data-theme]').forEach(el => {
    const k = el.dataset.theme;
    if (k === 'hero-badge')          el.textContent = THEME.hero.badge;
    if (k === 'hero-headline')       el.textContent = THEME.hero.headline;
    if (k === 'hero-sub')            el.textContent = THEME.hero.sub;
    if (k === 'cta-primary')  { el.textContent = THEME.hero.cta.primary.label;   el.href = THEME.hero.cta.primary.href; }
    if (k === 'cta-secondary') { el.textContent = THEME.hero.cta.secondary.label; el.href = THEME.hero.cta.secondary.href; }
    if (k === 'categories-heading') el.textContent = THEME.categories.heading;
    if (k === 'categories-sub')     el.textContent = THEME.categories.sub;
  });

  const grid = document.querySelector('.cat-grid');
  if (grid && THEME.categories.cards) {
    grid.innerHTML = THEME.categories.cards.map((cat, i) => `
      <article class="cat-card" ${i === 0 ? 'id="new-arrivals"' : ''}
        style="
          --card-bg-from:    ${cat.bgFrom};
          --card-bg-to:      ${cat.bgTo};
          --card-blob:       ${cat.blobColor};
          --card-text:       ${cat.textColor};
          --card-link-bg:    ${cat.linkBg};
          --card-link-color: ${cat.linkColor};
        ">
        <span class="cat-icon" aria-hidden="true">${cat.icon}</span>
        <div>
          <p class="cat-label">${cat.label}</p>
          <h3 class="cat-title">${cat.title}</h3>
          <a href="${cat.href}" class="cat-link">${cat.linkText}</a>
        </div>
      </article>`
    ).join('');
  }

  document.title = `${THEME.brand.name} — ${THEME.brand.tagline}`;
}

/* ============================================================
   SKY — sun + drifting clouds
   ============================================================ */
function cloudSVG(w) {
  const h = Math.round(w * 0.55);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 200 110" fill="none">
    <rect x="20" y="62" width="160" height="40" rx="20" fill="white"/>
    <circle cx="55"  cy="65" r="34" fill="white"/>
    <circle cx="100" cy="52" r="44" fill="white"/>
    <circle cx="148" cy="62" r="32" fill="white"/>
    <ellipse cx="100" cy="100" rx="75" ry="5" fill="rgba(100,150,210,0.1)"/>
  </svg>`;
}

function buildSkyDecor() {
  const sky = document.querySelector('.hero-sky');
  if (!sky) return;

  const sun = document.createElement('div');
  sun.className = 'sky-sun';
  sky.appendChild(sun);

  [
    { top: '12%', left:  '2%', width: 115, dur: '40s', delay:    '0s' },
    { top:  '7%', left: '45%', width:  95, dur: '56s', delay: '-20s'  },
    { top: '19%', left: '20%', width:  88, dur: '48s', delay: '-33s'  },
    { top:  '9%', left: '70%', width: 105, dur: '44s', delay: '-12s'  },
    { top: '17%', left: '-7%', width: 125, dur: '64s', delay: '-44s'  },
  ].forEach(def => {
    const cloud = document.createElement('div');
    cloud.className = 'sky-cloud';
    cloud.innerHTML = cloudSVG(def.width);
    Object.assign(cloud.style, {
      top:               def.top,
      left:              def.left,
      animationDuration: def.dur,
      animationDelay:    def.delay,
    });
    sky.appendChild(cloud);
  });
}

/* ============================================================
   FLOATING DOODLES
   ============================================================ */
const DOODLE_TYPES = [
  { html: () => `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 15,9 22,9 16,14 18,21 12,16 6,21 8,14 2,9 9,9"/></svg>`, cls: 'doodle-star' },
  { html: () => `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 15,9 22,9 16,14 18,21 12,16 6,21 8,14 2,9 9,9"/></svg>`, cls: 'doodle-star' },
  { html: '♥',  cls: 'doodle-heart'    },
  { html: '⚡', cls: 'doodle-zap'      },
  { html: '',   cls: 'doodle-ring'     },
  { html: () => `<svg width="44" height="14" viewBox="0 0 48 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M2,8 Q8,2 14,8 Q20,14 26,8 Q32,2 38,8 Q44,14 46,8"/></svg>`, cls: 'doodle-squiggle' },
];

function spawnDoodles() {
  const container = document.querySelector('.hero-doodles');
  if (!container) return;

  for (let i = 0; i < 13; i++) {
    setTimeout(() => {
      const def = DOODLE_TYPES[randInt(0, DOODLE_TYPES.length - 1)];
      const el  = document.createElement('div');
      el.classList.add('doodle', def.cls);
      el.innerHTML = typeof def.html === 'function' ? def.html() : def.html;
      Object.assign(el.style, {
        top:               rand(6,  40) + '%',   /* sky only — above the fort */
        left:              rand(3,  93) + '%',
        animationDelay:    rand(0,   4).toFixed(1) + 's',
        animationDuration: rand(5,   9).toFixed(1) + 's',
        transform:         `rotate(${rand(-28, 28).toFixed(0)}deg)`,
      });
      container.appendChild(el);
      requestAnimationFrame(() => {
        el.style.animation += ', doodle-spawn 0.55s ease forwards';
        el.style.opacity = '1';
      });
    }, i * 110);
  }
}

/* ============================================================
   BATTLEMENTS — fills .fort-battlements with merlon divs
   ============================================================ */
function buildBattlements() {
  const row = document.querySelector('.fort-battlements');
  if (!row) return;
  row.innerHTML = '';
  const count = Math.ceil(window.innerWidth / 60) + 4;
  for (let i = 0; i < count; i++) {
    const m = document.createElement('div');
    m.className = 'fort-merlon';
    row.appendChild(m);
  }
}

/* ============================================================
   NAV — transparent → frosted on scroll
   ============================================================ */
function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ============================================================
   RIPPLE on primary CTA
   ============================================================ */
function initRipple() {
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      Object.assign(ripple.style, {
        position:      'absolute',
        width:          size + 'px',
        height:         size + 'px',
        left:          (e.clientX - rect.left - size / 2) + 'px',
        top:           (e.clientY - rect.top  - size / 2) + 'px',
        background:    'rgba(255,255,255,0.32)',
        borderRadius:  '50%',
        transform:     'scale(0)',
        animation:     'ripple-burst 0.5s ease-out forwards',
        pointerEvents: 'none',
      });
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ============================================================
   SCROLL REVEAL for category cards
   ============================================================ */
function initScrollReveal() {
  const cards = document.querySelectorAll('.cat-card');
  if (!cards.length) return;
  cards.forEach((card, i) => {
    Object.assign(card.style, {
      opacity:    '0',
      transform:  'translateY(28px)',
      transition: `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`,
    });
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  cards.forEach(card => io.observe(card));
}

/* ============================================================
   KEYFRAMES (injected once)
   ============================================================ */
function injectKeyframes() {
  if (document.getElementById('fc-keyframes')) return;
  const s = document.createElement('style');
  s.id = 'fc-keyframes';
  s.textContent = `
    @keyframes cloud-drift {
      from { transform: translateX(0); }
      to   { transform: translateX(115vw); }
    }
    @keyframes sun-pulse {
      0%,100% { box-shadow: 0 0 0 0 rgba(255,217,61,.3), 0 0 60px 22px rgba(255,235,100,.28); }
      50%     { box-shadow: 0 0 0 18px rgba(255,217,61,0), 0 0 80px 34px rgba(255,235,100,.42); }
    }
    @keyframes doodle-float {
      0%,100% { transform: translateY(0px) rotate(0deg); }
      33%     { transform: translateY(-13px) rotate(5deg); }
      66%     { transform: translateY(-6px)  rotate(-4deg); }
    }
    @keyframes doodle-spawn {
      from { opacity:0; transform: translateY(10px) scale(0.65); }
      to   { opacity:1; transform: translateY(0)    scale(1); }
    }
    @keyframes ripple-burst {
      to { transform: scale(2.6); opacity: 0; }
    }
  `;
  document.head.appendChild(s);
}

/* ============================================================
   INIT
   ============================================================ */
function init() {
  injectKeyframes();
  applyTheme();
  buildSkyDecor();
  buildBattlements();
  spawnDoodles();
  initNavScroll();
  initRipple();
  initScrollReveal();
}

window.addEventListener('resize', () => {
  clearTimeout(window._resizeTimer);
  window._resizeTimer = setTimeout(buildBattlements, 120);
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
