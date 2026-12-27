// =============================================
// THEME TOGGLE
// =============================================

const toggle = document.getElementById('themeToggle');
const html = document.documentElement;

const saved = localStorage.getItem('theme') || 'light';

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);

  const sun = toggle?.querySelector('.icon-sun');
  const moon = toggle?.querySelector('.icon-moon');

  if (sun && moon) {
    // Tema scuro: mostra il sole
    // Tema chiaro: mostra la luna
    sun.hidden = theme !== 'dark';
    moon.hidden = theme !== 'light';
  }

  toggle?.setAttribute(
    'aria-label',
    theme === 'light'
      ? 'Attiva modalità notturna'
      : 'Attiva modalità chiara'
  );

  // Debug: verifica quale icona è visibile
  console.log('Tema attivo:', theme);
  console.log('Sole nascosto:', sun?.hidden);
  console.log('Luna nascosta:', moon?.hidden);
}

// Applica il tema salvato all'avvio
applyTheme(saved);

// Cambia tema al click
toggle?.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';

  applyTheme(next);
  localStorage.setItem('theme', next);
});


// =============================================
// HAMBURGER SLIDE MENU (LEFT -> RIGHT)
// =============================================

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navBackdrop = document.getElementById('navBackdrop');

function setMenuState(open) {
  navLinks?.classList.toggle('open', open);
  navToggle?.classList.toggle('active', open);

  navToggle?.setAttribute('aria-expanded', String(open));

  if (navBackdrop) {
    navBackdrop.hidden = !open;
  }
}

// Apertura e chiusura menu
navToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.contains('open') ?? false;
  setMenuState(!isOpen);
});

// Chiusura cliccando sullo sfondo
navBackdrop?.addEventListener('click', () => {
  setMenuState(false);
});

// Chiusura con tasto ESC
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    setMenuState(false);
  }
});

// Chiudi menu mobile al click sulle ancore
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    setMenuState(false);
  });
});


// =============================================
// CONTENT VISIBILITY
// =============================================

// Segna subito tutto come visibile
// Nessun effetto reveal allo scorrimento

document
  .querySelectorAll(
    '.card, .value-item, .stack-group, .experiment, .principle, .reading-list'
  )
  .forEach(el => {
    el.classList.add('visible');
  });
