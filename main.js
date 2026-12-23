// Theme toggle
const toggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved preference
const saved = localStorage.getItem('theme') || 'light';

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);

  const sun = toggle?.querySelector('.icon-sun');
  const moon = toggle?.querySelector('.icon-moon');
  if (sun && moon) {
    sun.hidden = theme !== 'dark';
    moon.hidden = theme !== 'light';
  }
  toggle?.setAttribute('aria-label', theme === 'light' ? 'Attiva modalità notturna' : 'Attiva modalità chiara');
}

applyTheme(saved);

toggle?.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// Intersection Observer — scroll reveal
const reveals = document.querySelectorAll('.card, .value-item, .stack-group, .experiment, .principle, .reading-list');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
reveals.forEach(el => observer.observe(el));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Mouse-reactive game lighting
if (window.matchMedia('(pointer: fine)').matches) {
  const glowPalette = [
    'rgba(229,0,149,0.18)',
    'rgba(105,41,254,0.18)',
    'rgba(184,147,180,0.20)',
    'rgba(119,118,164,0.18)'
  ];
  let glowIndex = 0;

  document.addEventListener('pointermove', event => {
    document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);

    const nextIndex = Math.floor((event.clientX / window.innerWidth) * glowPalette.length);
    const clampedIndex = Math.max(0, Math.min(glowPalette.length - 1, nextIndex));
    if (clampedIndex !== glowIndex) {
      glowIndex = clampedIndex;
      document.documentElement.style.setProperty('--mouse-glow', glowPalette[glowIndex]);
      document.documentElement.style.setProperty('--mouse-glow-secondary', glowPalette[(glowIndex + 1) % glowPalette.length]);
    }
  });
}

// Indie-game interaction polish
if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) perspective(900px) rotateX(${y * -2.5}deg) rotateY(${x * 2.5}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}