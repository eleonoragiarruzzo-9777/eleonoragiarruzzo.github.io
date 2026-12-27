// =============================================
// THEME TOGGLE
// =============================================

const toggle = document.getElementById('themeToggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'light';

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);

  toggle?.setAttribute(
    'aria-label',
    theme === 'light'
      ? 'Attiva modalità notturna'
      : 'Attiva modalità chiara'
  );
}

applyTheme(savedTheme);

toggle?.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';

  applyTheme(next);
  localStorage.setItem('theme', next);
});


// =============================================
// LANGUAGE SWITCH (ITA / ENG)
// =============================================

const TRANSLATIONS = {
  it: {
    pageTitle: 'Eleonora Giarruzzo | Portfolio',
    skipLink: 'Salta al contenuto',
    navProjects: 'Progetti',
    navApproach: 'Approccio',
    navTools: 'Strumenti',
    navSkills: 'Competenze',
    navContacts: 'Contatti',
    heroEyebrow: 'Milano // Web Development // Digital Solutions',
    heroTitle: '<span class="line">Progetto esperienze.</span><span class="line">Sviluppo <em>soluzioni.</em></span><span class="line">Trasformo idee in realtà.</span>',
    heroDesc: 'Sono Eleonora, Junior Web Developer con background in ambito IT/ICT.<br>Unisco sviluppo web, progettazione digitale e tecnologie AI per realizzare soluzioni funzionali e intuitive.<br>Mi piace analizzare i problemi, sperimentare nuove tecnologie e trasformare le idee in progetti concreti.',
    heroCta: 'Esplora i progetti',
    projectsLabel: 'Selected works // progetti selezionati',
    projectsTitle: 'Progetti',
    statusLive: 'Live',
    statusDone: 'Completato',
    statusPaused: 'In pausa',
    statusWip: 'In sviluppo',
    p1Title: 'Chatbot Aziendale',
    p1Desc: "Assistente conversazionale progettato per supportare l'assistenza clienti attraverso workflow guidati, knowledge base e interazioni strutturate.",
    p2Tag: 'Progetto di tesi',
    p2Title: 'Gioco Interattivo 2D',
    p2Desc: 'Progetto videoludico sviluppato come lavoro di tesi. Sperimentazione con Godot, meccaniche di gioco personalizzate e integrazioni AI.',
    p3Title: 'Dashboard Preventivi',
    p3Desc: 'Applicazione web per la creazione e gestione di preventivi, progettata con una struttura modulare e possibilità di evoluzione futura.',
    p4Desc: "Ecosistema digitale per l'organizzazione personale, progettato per integrare pianificazione, monitoraggio delle attività e un'esperienza motivazionale.",
    p5Desc: 'Progetto videoludico 2.5D dallo stile gothic, che combina world building, game design, narrazione e sperimentazione grafica.',
    approachLabel: 'Working method // come lavoro',
    approachTitle: 'Approccio',
    v1Title: 'Analisi e comprensione',
    v1Desc: 'Ogni progetto inizia dalla comprensione del problema. Analizzo il contesto, individuo le necessità e definisco gli obiettivi prima di scegliere strumenti e tecnologie.',
    v2Title: 'Progettazione',
    v2Desc: 'Organizzo le idee e definisco la struttura. Progetto soluzioni funzionali, intuitive e coerenti con gli obiettivi del progetto.',
    v3Title: 'Sviluppo e sperimentazione',
    v3Desc: 'Trasformo il progetto in una soluzione concreta. Sperimentare nuove tecnologie, testare approcci differenti e imparare facendo sono parte integrante del mio processo.',
    v4Title: 'Test e miglioramento',
    v4Desc: "Verifico il funzionamento, individuo eventuali criticità e miglioro progressivamente il risultato. Ogni progetto è un'occasione per consolidare competenze e acquisirne di nuove.",
    toolsTitle: 'Strumenti',
    t1Title: 'Design & Grafica',
    t1Desc: 'Ideazione visiva, interfacce e progettazione creativa.',
    t2Desc: 'Ambiente di sviluppo, linguaggi e strumenti per costruire soluzioni digitali.',
    t3Desc: 'Gestione dei dati, strutture e comunicazione tra servizi.',
    t4Desc: 'Intelligenza artificiale, automazione e sistemi conversazionali.',
    t5Desc: 'Organizzazione, documentazione e gestione delle attività.',
    skillsTitle: 'Competenze',
    footerName: 'Idee da sviluppare.<br>Soluzioni da costruire.',
    footerTagline: "Ogni progetto è un'opportunità per imparare, sperimentare e creare qualcosa di concreto.",
    footerStatus: 'Sempre in evoluzione.'
  },
  en: {
    pageTitle: 'Eleonora Giarruzzo | Portfolio',
    skipLink: 'Skip to content',
    navProjects: 'Projects',
    navApproach: 'Approach',
    navTools: 'Tools',
    navSkills: 'Skills',
    navContacts: 'Contacts',
    heroEyebrow: 'Milan // Web Development // Digital Solutions',
    heroTitle: '<span class="line">I design experiences.</span><span class="line">I build <em>solutions.</em></span><span class="line">I turn ideas into reality.</span>',
    heroDesc: "I'm Eleonora, a Junior Web Developer with an IT/ICT background.<br>I combine web development, digital design and AI technologies to build functional, intuitive solutions.<br>I enjoy analyzing problems, experimenting with new tech and turning ideas into real projects.",
    heroCta: 'Explore projects',
    projectsLabel: 'Selected works // featured projects',
    projectsTitle: 'Projects',
    statusLive: 'Live',
    statusDone: 'Completed',
    statusPaused: 'Paused',
    statusWip: 'In progress',
    p1Title: 'Business Chatbot',
    p1Desc: 'Conversational assistant designed to support customer service through guided workflows, a knowledge base and structured interactions.',
    p2Tag: 'Thesis project',
    p2Title: '2D Interactive Game',
    p2Desc: 'Game project developed as a thesis work. Experimentation with Godot, custom game mechanics and AI integrations.',
    p3Title: 'Quotes Dashboard',
    p3Desc: 'Web application for creating and managing quotes, designed with a modular structure ready for future evolution.',
    p4Desc: 'Digital ecosystem for personal organization, designed to integrate planning, task tracking and a motivational experience.',
    p5Desc: 'Gothic-style 2.5D game project combining world building, game design, storytelling and visual experimentation.',
    approachLabel: 'Working method // how I work',
    approachTitle: 'Approach',
    v1Title: 'Analysis & understanding',
    v1Desc: 'Every project starts by understanding the problem. I analyze the context, identify needs and define goals before choosing tools and technologies.',
    v2Title: 'Design',
    v2Desc: 'I organize ideas and define the structure. I design functional, intuitive solutions aligned with project goals.',
    v3Title: 'Development & experimentation',
    v3Desc: 'I turn the project into a concrete solution. Experimenting with new technologies, testing different approaches and learning by doing are core to my process.',
    v4Title: 'Testing & improvement',
    v4Desc: 'I verify how things work, spot issues and progressively improve the result. Every project is an opportunity to strengthen skills and learn new ones.',
    toolsTitle: 'Tools',
    t1Title: 'Design & Graphics',
    t1Desc: 'Visual ideation, interfaces and creative design.',
    t2Desc: 'Development environment, languages and tools to build digital solutions.',
    t3Desc: 'Data management, structures and communication between services.',
    t4Desc: 'Artificial intelligence, automation and conversational systems.',
    t5Desc: 'Organization, documentation and task management.',
    skillsTitle: 'Skills',
    footerName: 'Ideas to develop.<br>Solutions to build.',
    footerTagline: 'Every project is an opportunity to learn, experiment and create something concrete.',
    footerStatus: 'Always evolving.'
  }
};

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.it;
  html.lang = lang;
  document.title = dict.pageTitle;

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
}

const savedLang = localStorage.getItem('lang') || 'it';
applyLanguage(savedLang);

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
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

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.contains('open') ?? false;
  setMenuState(!isOpen);
});

navBackdrop?.addEventListener('click', () => {
  setMenuState(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    setMenuState(false);
  }
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    setMenuState(false);
  });
});


// =============================================
// CONTENT VISIBILITY
// =============================================

document
  .querySelectorAll('.card, .value-item, .stack-group')
  .forEach(el => {
    el.classList.add('visible');
  });