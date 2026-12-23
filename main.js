// Theme toggle
const toggle = document.getElementById('themeToggle');
const html = document.documentElement;

const saved = localStorage.getItem('theme') || 'light';

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);

  const sun = toggle?.querySelector('.icon-sun');
  const moon = toggle?.querySelector('.icon-moon');
  if (sun && moon) {
    sun.hidden = theme !== 'dark';
    moon.hidden = theme !== 'light';
  }
  toggle?.setAttribute(
    'aria-label',
    theme === 'light' ? 'Attiva modalità notturna' : 'Attiva modalità chiara'
  );
}

applyTheme(saved);

toggle?.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// Hamburger slide menu (left -> right)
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

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.contains('open') ?? false;
  setMenuState(!isOpen);
});

navBackdrop?.addEventListener('click', () => setMenuState(false));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    setMenuState(false);
  }
});

// Chiudi menu mobile al click sulle ancore senza animazione di scorrimento
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    setMenuState(false);
  });
});

// Segna subito tutto come visibile (nessun effetto reveal allo scorrimento)
document
  .querySelectorAll('.card, .value-item, .stack-group, .experiment, .principle, .reading-list')
  .forEach(el => el.classList.add('visible'));