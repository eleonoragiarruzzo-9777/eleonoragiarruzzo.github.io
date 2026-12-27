// =============================================
// SHARED UI: THEME, MOBILE MENU & LIGHTBOX
// =============================================

const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

const LOGO_ASSETS = {
  light: 'logo_light.svg',
  dark: 'logo_dark.svg'
};

function syncThemeLogos(theme) {
  const targetLogo = theme === 'dark' ? LOGO_ASSETS.dark : LOGO_ASSETS.light;
  document.querySelectorAll('img[data-theme-logo]').forEach(img => {
    img.src = targetLogo;
  });
}

function applyTheme(theme) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  html.setAttribute('data-theme', normalized);
  syncThemeLogos(normalized);

  themeToggle?.setAttribute(
    'aria-label',
    normalized === 'light' ? 'Attiva modalità notturna' : 'Attiva modalità chiara'
  );
}

applyTheme(localStorage.getItem('theme') || 'light');

themeToggle?.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// Hamburger menu
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navBackdrop = document.getElementById('navBackdrop');

function setMenuState(open) {
  navLinks?.classList.toggle('open', open);
  navToggle?.classList.toggle('active', open);
  navToggle?.setAttribute('aria-expanded', String(open));
  if (navBackdrop) navBackdrop.hidden = !open;
}

navToggle?.addEventListener('click', () => {
  setMenuState(!(navLinks?.classList.contains('open') ?? false));
});

navBackdrop?.addEventListener('click', () => setMenuState(false));

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => setMenuState(false));
});

// Helper i18n condiviso
window.PortfolioI18n = {
  apply(dict, lang) {
    html.lang = lang;
    if (dict.pageTitle) document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    localStorage.setItem('lang', lang);
  },
  getSavedLang() {
    return localStorage.getItem('lang') || 'it';
  }
};

// Lightbox (usato nelle pagine progetto, innocuo se assente)
window.openLightbox = function openLightbox(el) {
  const media = el?.querySelector('img, video');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  if (!media || !lb || !lbImg) return;

  lbImg.src = media.currentSrc || media.src;
  lbImg.alt = media.alt || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeLightbox = function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  document.body.style.overflow = '';
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    setMenuState(false);
    window.closeLightbox();
  }
});