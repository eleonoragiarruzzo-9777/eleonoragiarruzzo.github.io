// =============================================
// PROJECT PAGES: I18N & PROGRESS BAR
// =============================================

const COMMON_NAV_I18N = {
  it: {
    skipLink: 'Salta al contenuto',
    navProjects: 'Progetti',
    navApproach: 'Approccio',
    navTools: 'Strumenti',
    navSkills: 'Competenze',
    navContacts: 'Contatti',
    progressLabel: 'Avanzamento progetto',
    btnBack: '← tutti i progetti',
    btnNext: 'prossimo progetto →',
    mediaCaption: "// clicca su un'immagine per ingrandirla",
    lightboxClose: '[ chiudi ]'
  },
  en: {
    skipLink: 'Skip to content',
    navProjects: 'Projects',
    navApproach: 'Approach',
    navTools: 'Tools',
    navSkills: 'Skills',
    navContacts: 'Contacts',
    progressLabel: 'Project progress',
    btnBack: '← all projects',
    btnNext: 'next project →',
    mediaCaption: '// click an image to enlarge',
    lightboxClose: '[ close ]'
  }
};

const PROJECT_I18N = {
  chatbot: {
    it: {
      pageTitle: 'Chatbot Aziendale | Portfolio',
      projNum: 'Progetto 01',
      projBadge: 'live + in evoluzione',
      projTitle: 'Chatbot Aziendale',
      projTagline: "Un assistente conversazionale per l'assistenza clienti, costruito per essere scalabile dal primo nodo.",
      sidebarStatusLabel: 'Stato',
      sidebarStatusValue: 'Live — implementazioni continue',
      sidebarTechLabel: 'Tecnologie',
      sidebarTypeLabel: 'Tipologia',
      sidebarTypeValue: 'Progetto aziendale',
      sec1Title: 'Obiettivo',
      sec1Body: "Creare un chatbot per l'assistenza clienti capace di rispondere in modo coerente con il contesto della conversazione.",
      sec2Title: 'Processo di creazione',
      sec3Title: 'Stato del progetto',
      sec4Title: 'Prossimi step'
    },
    en: {
      pageTitle: 'Business Chatbot | Portfolio',
      projNum: 'Project 01',
      projBadge: 'live + evolving',
      projTitle: 'Business Chatbot',
      projTagline: 'A conversational assistant for customer support, built to stay scalable from the very first node.',
      sidebarStatusLabel: 'Status',
      sidebarStatusValue: 'Live — continuous updates',
      sidebarTechLabel: 'Technologies',
      sidebarTypeLabel: 'Type',
      sidebarTypeValue: 'Company project',
      sec1Title: 'Goal',
      sec1Body: 'Build a customer support chatbot able to reply consistently with the conversation context.',
      sec2Title: 'Creation process',
      sec3Title: 'Project status',
      sec4Title: 'Next steps'
    }
  }
};

const projectKey = document.body.dataset.project || 'chatbot';

function applyProjectLang(lang) {
  const dict = {
    ...(COMMON_NAV_I18N[lang] || COMMON_NAV_I18N.it),
    ...((PROJECT_I18N[projectKey] && PROJECT_I18N[projectKey][lang]) || {})
  };
  window.PortfolioI18n.apply(dict, lang);
}

// Sincronizza barra avanzamento da data-project-progress
const rawProgress = Number(document.body.dataset.projectProgress);
if (!Number.isNaN(rawProgress)) {
  const clamped = Math.max(0, Math.min(100, rawProgress));
  const fill = document.querySelector('.project-progress-fill');
  const track = document.querySelector('.project-progress-track');
  const valueEl = document.getElementById('projectProgressValue');

  if (fill) fill.style.width = `${clamped}%`;
  if (track) track.setAttribute('aria-valuenow', String(clamped));
  if (valueEl) valueEl.textContent = `${clamped}%`;
}

applyProjectLang(window.PortfolioI18n.getSavedLang());

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyProjectLang(btn.dataset.lang));
});