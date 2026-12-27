// =============================================
// PROJECT PAGES: I18N & PROGRESS BAR
// Dipende da shared.js (window.PortfolioI18n)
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
    btnPrev: '← progetto precedente',
    btnNext: 'prossimo progetto →',
    btnAll: 'tutti i progetti →',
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
    btnPrev: '← previous project',
    btnNext: 'next project →',
    btnAll: 'all projects →',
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
      sec1Body: "Creare un chatbot per l'assistenza clienti capace di rispondere in modo coerente con il contesto della conversazione. L'interazione è guidata da scelte strutturate — l'utente non digita testo libero, ma seleziona tra opzioni proposte dal bot, rendendo il flusso prevedibile, chiaro e controllabile.",
      mediaMainAlt: 'Descrizione schermata principale',
      mediaDemoAlt: 'Demo animata',
      mediaDetailAlt: 'Dettaglio UI',
      sec2Title: 'Processo di creazione',
      sec2P1: 'Il punto di partenza è stato trovare uno strumento che permettesse di costruire il chatbot in modo rapido, senza richiedere infrastruttura custom. La scelta è ricaduta su <strong>Botpress</strong> dopo una fase di ricerca comparativa.',
      sec2P2: "Dopo aver aperto il profilo e familiarizzato con l'ambiente, ho iniziato costruendo i nodi basilari e popolando la knowledge base con le informazioni aziendali. Qui è arrivato il primo errore significativo: avevo costruito tutto nel <strong>main flow</strong>, che è diventato rapidamente un blocco monolitico, difficile da leggere e impossibile da scalare.",
      insightLabel: '// errore → apprendimento',
      insightBody: 'Ricostruire tutto usando i <strong>workflow separati</strong> ha richiesto tempo, ma ha trasformato il progetto. La struttura risultante è modulare, ogni flusso ha una responsabilità precisa, il main è pulito. È la differenza tra codice che funziona e codice che si può mantenere.',
      sec3Title: 'Stato del progetto',
      sec3Body: 'Il chatbot è attivo e in produzione. Non è un progetto "finito" nel senso classico — viene aggiornato continuamente con nuovi flussi, nuove voci nella knowledge base e piccoli miglioramenti ai messaggi. È uno strumento vivo.',
      sec4Title: 'Prossimi step',
      step1Title: 'Risposte con immagini',
      step1Body: 'Integrare contenuti visivi nelle risposte per rendere alcune informazioni più immediate — schede prodotto, istruzioni, FAQ visuali.',
      step2Title: 'Testi più ricchi',
      step2Body: 'Migliorare la formattazione delle risposte testuali, introducendo struttura e gerarchia dove serve.'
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
      sec1Body: 'Build a customer support chatbot able to reply consistently with the conversation context. Interaction is guided by structured choices—users pick from options rather than typing free text, keeping flows predictable and clear.',
      mediaMainAlt: 'Main chatbot screen',
      mediaDemoAlt: 'Animated demo',
      mediaDetailAlt: 'UI detail',
      sec2Title: 'Creation process',
      sec2P1: 'The starting point was finding a tool to build the chatbot fast without custom infrastructure. After a comparison, I chose <strong>Botpress</strong>.',
      sec2P2: 'After setting up the account and learning the workspace, I built basic nodes and filled the knowledge base with company info. My first big mistake was putting everything in the <strong>main flow</strong>, which quickly became monolithic and hard to scale.',
      insightLabel: '// mistake → learning',
      insightBody: 'Rebuilding with <strong>separate workflows</strong> took time, but transformed the project into a modular structure where each flow has a clear responsibility.',
      sec3Title: 'Project status',
      sec3Body: 'The chatbot is live in production. It is not "finished" in the traditional sense—it receives ongoing flows, knowledge base entries and copy refinements.',
      sec4Title: 'Next steps',
      step1Title: 'Image responses',
      step1Body: 'Add visual content to replies for faster comprehension—product cards, guides and visual FAQs.',
      step2Title: 'Richer copy',
      step2Body: 'Improve text formatting with stronger hierarchy and structure where needed.'
    }
  },

  game2d: {
    it: {
      pageTitle: 'Gioco Interattivo 2D | Portfolio',
      projNum: 'Progetto 02',
      projSubtag: 'Tesi',
      projBadge: 'completato',
      projTitle: 'Gioco Interattivo 2D',
      projTagline: 'Un gioco 2D sviluppato come progetto di tesi, con meccaniche costruite integrando tutorial, Godot e AI.',
      sidebarStatusLabel: 'Stato',
      sidebarStatusValue: 'Completato',
      sidebarTechLabel: 'Tecnologie',
      sidebarTypeLabel: 'Tipologia',
      sidebarTypeValue: 'Progetto di tesi',
      sec1Title: 'Obiettivo',
      sec1Body: "Sviluppare un gioco 2D funzionante come progetto di tesi, esplorando un ambiente di sviluppo nuovo partendo da zero. L'obiettivo non era solo costruire il gioco, ma capire il processo — come si sceglie uno strumento, come lo si impara, come si integrano risorse esterne (tutorial, AI) in un flusso di lavoro reale.",
      mediaMainAlt: 'Descrizione schermata principale',
      mediaDemoAlt: 'Demo animata',
      mediaDetailAlt: 'Dettaglio UI',
      sec2Title: 'Processo di creazione',
      sec2P1: 'Come per gli altri progetti, il primo passo è stato la ricerca dello strumento giusto. Il criterio: velocità di apprendimento, documentazione accessibile, comunità attiva. <strong>Godot</strong> ha soddisfatto tutti e tre.',
      sec2P2: 'Il linguaggio nativo di Godot, GDScript, ha una sintassi vicina a Python — leggibile, coerente, facile da seguire. Questo ha abbassato significativamente la curva di ingresso. I tutorial su YouTube hanno fornito la struttura di base delle meccaniche, che ho poi personalizzato e ampliato.',
      insightLabel: '// integrazione AI',
      insightBody: "Per alcune meccaniche specifiche ho usato l'AI come strumento di supporto al codice — non per generare tutto, ma per sbloccare punti critici, capire pattern e accelerare l'integrazione di logiche più complesse.",
      sec3Title: 'Stato del progetto',
      sec3Body: 'Il gioco è completo nella sua versione di tesi — meccaniche funzionanti, livello giocabile, obiettivi raggiunti. Il progetto è chiuso come consegna, ma aperto come punto di partenza per sviluppi futuri.',
      sec4Title: 'Prossimi step',
      step1Title: 'Nuovi livelli',
      step1Body: 'Espandere il gioco con livelli aggiuntivi, aumentando progressivamente la difficoltà e la complessità delle meccaniche.',
      step2Title: 'Introduzione e storia',
      step2Body: 'Aggiungere una narrativa — cutscene iniziale, contesto, personaggi con motivazioni.',
      step3Title: 'Nemici e nuove dinamiche',
      step3Body: 'Introdurre nemici con comportamenti diversi e meccaniche di gioco più elaborate.'
    },
    en: {
      pageTitle: '2D Interactive Game | Portfolio',
      projNum: 'Project 02',
      projSubtag: 'Thesis',
      projBadge: 'completed',
      projTitle: '2D Interactive Game',
      projTagline: 'A 2D game built as a thesis project, combining tutorials, Godot and AI.',
      sidebarStatusLabel: 'Status',
      sidebarStatusValue: 'Completed',
      sidebarTechLabel: 'Technologies',
      sidebarTypeLabel: 'Type',
      sidebarTypeValue: 'Thesis project',
      sec1Title: 'Goal',
      sec1Body: 'Build a working 2D game as a thesis project while exploring a new engine from scratch—focusing on tool selection, learning flow and integrating external resources like tutorials and AI.',
      mediaMainAlt: 'Main game screen',
      mediaDemoAlt: 'Animated gameplay demo',
      mediaDetailAlt: 'UI detail',
      sec2Title: 'Creation process',
      sec2P1: 'As with the other projects, the first step was picking the right tool: fast onboarding, clear docs and an active community. <strong>Godot</strong> checked all three boxes.',
      sec2P2: 'GDScript has a Python-like syntax that kept the learning curve manageable. YouTube tutorials gave the initial mechanics, which I then customized and expanded.',
      insightLabel: '// AI integration',
      insightBody: 'For specific mechanics I used AI as a coding aid—unblocking edge cases, clarifying patterns and speeding up complex logic.',
      sec3Title: 'Project status',
      sec3Body: 'Complete in its thesis version—working mechanics, playable level and goals met—closed as a deliverable yet open for future expansion.',
      sec4Title: 'Next steps',
      step1Title: 'New levels',
      step1Body: 'Add more levels with gradually higher difficulty and mechanics depth.',
      step2Title: 'Intro and story',
      step2Body: 'Introduce narrative framing—opening cutscene, world context and character motivations.',
      step3Title: 'Enemies and dynamics',
      step3Body: 'Add varied enemy behaviors and richer gameplay interactions.'
    }
  },

  dashboard: {
    it: {
      pageTitle: 'Dashboard Preventivi | Portfolio',
      projNum: 'Progetto 03',
      projBadge: 'in pausa',
      projTitle: 'Dashboard Preventivi',
      projTagline: "Applicazione web per creare preventivi — online e offline — con una visione chiara su dove potrà arrivare con l'AI.",
      sidebarStatusLabel: 'Stato',
      sidebarStatusValue: 'In pausa',
      sidebarTechLabel: 'Tecnologie',
      sidebarTypeLabel: 'Tipologia',
      sidebarTypeValue: 'Web app — SWA',
      sec1Title: 'Obiettivo',
      sec1Body: "Costruire un'applicazione web per la creazione di preventivi, utilizzabile sia online che offline. Il problema di partenza era pratico: serve uno strumento flessibile, non un foglio Excel rigido. La soluzione è una <strong>Static Web App</strong> — leggera, deployabile ovunque, e soprattutto aperta a integrazioni future.",
      mediaMainAlt: 'Descrizione schermata principale',
      mediaModalAlt: 'Modale di prodotto',
      mediaDetailAlt: 'Dettaglio UI',
      sec2Title: 'Processo di creazione',
      sec2P1: 'Il punto di partenza è stato una domanda precisa: Excel o applicazione? La risposta non era scontata. Excel è immediato, familiare, zero sviluppo. Ma ha un limite strutturale: non scala, non si integra, non evolve.',
      sec2P2: "La scelta dell'applicazione web è nata da una visione a lungo termine: costruire qualcosa su cui si possa costruire ancora. Una SWA in HTML, CSS, JavaScript e Python offre la base tecnica giusta — portabile, manutenibile, estendibile.",
      insightLabel: '// la vera ragione',
      insightBody: "La scelta di non usare Excel non era solo tecnica. Era strategica: volevo lasciare la porta aperta all'<strong>integrazione AI</strong>. Un'applicazione web può ospitare un modello che genera il preventivo in autonomia. Un foglio Excel no.",
      sec3Title: 'Stato del progetto',
      sec3Body: 'Il progetto è attualmente in pausa. La struttura base è definita, le scelte tecnologiche sono solide. La pausa non è abbandono — è attesa del momento giusto per riprendere con la giusta energia e continuità.',
      sec4Title: 'Prossimi step',
      step1Title: "Feedback immediato per l'utente",
      step1Body: "Migliorare l'esperienza d'uso con validazioni in tempo reale, messaggi di conferma e stati visivi chiari durante la compilazione.",
      step2Title: 'Regole per le scelte',
      step2Body: 'Implementare logiche condizionali — certi campi si attivano in base ad altri, certi valori escludono opzioni, il preventivo si costruisce in modo guidato.',
      step3Title: 'Integrazione AI',
      step3Body: 'Il passo finale e più ambizioso: un modello che legge i dati inseriti e genera il preventivo in autonomia, riducendo il lavoro manuale a zero.'
    },
    en: {
      pageTitle: 'Quotes Dashboard | Portfolio',
      projNum: 'Project 03',
      projBadge: 'paused',
      projTitle: 'Quotes Dashboard',
      projTagline: 'Web app for building quotes—online and offline—with a clear vision for future AI integration.',
      sidebarStatusLabel: 'Status',
      sidebarStatusValue: 'Paused',
      sidebarTechLabel: 'Technologies',
      sidebarTypeLabel: 'Type',
      sidebarTypeValue: 'Web app — SWA',
      sec1Title: 'Goal',
      sec1Body: 'Build a web app to create quotes online and offline. Instead of a rigid spreadsheet, a <strong>Static Web App</strong> keeps deployment light and leaves room for future extensions.',
      mediaMainAlt: 'Main screen preview',
      mediaModalAlt: 'Product modal preview',
      mediaDetailAlt: 'UI detail preview',
      sec2Title: 'Creation process',
      sec2P1: 'It started with a clear question: Excel or web app? Spreadsheets are fast upfront, but they do not scale, integrate or evolve well.',
      sec2P2: 'Choosing a web app was about longevity. A SWA built with HTML, CSS, JavaScript and Python provides a portable, maintainable foundation.',
      insightLabel: '// the real reason',
      insightBody: 'Moving away from Excel was also strategic: keeping the door open for <strong>AI integration</strong> that can draft quotes autonomously.',
      sec3Title: 'Project status',
      sec3Body: 'Currently paused. The core structure and tech stack are solid; pausing is about picking the right moment to resume with momentum.',
      sec4Title: 'Next steps',
      step1Title: 'Immediate user feedback',
      step1Body: 'Add real-time validation, confirmation states and clearer visual cues while filling out quotes.',
      step2Title: 'Choice rules',
      step2Body: 'Implement conditional logic so dependent fields and exclusions guide quote assembly.',
      step3Title: 'AI integration',
      step3Body: 'Use a model to read inputs and generate quotes automatically, minimizing manual effort.'
    }
  },

  bloomos: {
    it: {
      pageTitle: 'BloomOS | Portfolio',
      projNum: 'Progetto 04',
      projSubtag: 'App · In corso',
      projTitle: 'BloomOS',
      projTagline: "Un ecosistema per pianificare la propria vita e tenere traccia del proprio giardino interiore. Non un'app — un mondo che cresce insieme a te.",
      phMain: 'Dashboard principale<br>— aggiungi screenshot —',
      phGarden: 'Living Garden<br>— aggiungi gif —',
      phArch: 'Architettura layer<br>— aggiungi immagine —',
      sidebarStatusLabel: 'Stato',
      sidebarStatusValue: 'In corso — fase di design',
      sidebarTechLabel: 'Tecnologie',
      sidebarTypeLabel: 'Tipologia',
      sidebarTypeValue: 'App personale',
      sec1Title: 'Obiettivo',
      sec1P1: "BloomOS non è un'app di produttività. È un ecosistema pensato per aiutare a pianificare la propria vita e tenere traccia del proprio <em>giardino interiore</em> — abitudini, obiettivi, emozioni, crescita personale.",
      sec1P2: "La filosofia centrale: <strong>l'utente non naviga tra schermate. Attraversa un mondo che cresce insieme a lui.</strong> Ogni elemento dell'interfaccia ha uno scopo funzionale e uno scopo emotivo.",
      sec2Title: 'Architettura',
      sec2Intro: 'BloomOS è costruita su due layer distinti ma intrecciati:',
      layer1Label: '// Layer 1 — Functional Architecture',
      layer1Body: "Tutto ciò che permette all'app di funzionare: Dashboard, Habit Tracker, Projects, Reading, Workout, Meal Planner, Finance, Analytics, Settings.",
      layer2Label: '// Layer 2 — Emotional Architecture',
      layer2Body: "Tutto ciò che rende BloomOS un'esperienza: Living Garden, Bloom Spirit, Personal Bloom, Seasons, Growth Insights, Archetypes, World Building. Questi elementi trasformano dati e abitudini in una storia personale.",
      sec3Title: 'Processo di creazione',
      sec3P1: "Il progetto nasce dall'osservazione di un problema: le app di produttività esistenti trattano la vita come una lista di task. BloomOS parte dalla domanda opposta — <strong>come si rappresenta la crescita di una persona?</strong>",
      sec3P2: "La fase attuale è di design system e architettura dell'informazione. Prima di scrivere una riga di codice, ogni flusso, ogni metafora visiva, ogni transizione deve avere una ragione precisa.",
      sec4Title: 'Prossimi step',
      step1Title: 'Design system completo',
      step1Body: 'Definire token, componenti, pattern di interazione e microanimazioni coerenti tra i due layer.',
      step2Title: 'Prototipo interattivo',
      step2Body: 'Costruire in Figma un prototipo navigabile del Living Garden e del Habit Tracker.',
      step3Title: 'Sviluppo MVP',
      step3Body: 'Portare il design in codice — iniziando dal layer funzionale, poi integrare progressivamente quello emotivo.'
    },
    en: {
      pageTitle: 'BloomOS | Portfolio',
      projNum: 'Project 04',
      projSubtag: 'App · In progress',
      projTitle: 'BloomOS',
      projTagline: 'An ecosystem for planning life and tracking your inner garden. Not just an app—a world that grows with you.',
      phMain: 'Main dashboard<br>— add screenshot —',
      phGarden: 'Living Garden<br>— add gif —',
      phArch: 'Layer architecture<br>— add image —',
      sidebarStatusLabel: 'Status',
      sidebarStatusValue: 'In progress — design phase',
      sidebarTechLabel: 'Technologies',
      sidebarTypeLabel: 'Type',
      sidebarTypeValue: 'Personal app',
      sec1Title: 'Goal',
      sec1P1: 'BloomOS is not a productivity app. It is an ecosystem designed to plan life and track your <em>inner garden</em>—habits, goals, emotions and personal growth.',
      sec1P2: 'Core philosophy: <strong>users do not browse screens; they move through a world that grows alongside them.</strong> Every UI element carries both a functional and an emotional purpose.',
      sec2Title: 'Architecture',
      sec2Intro: 'BloomOS is built on two distinct yet intertwined layers:',
      layer1Label: '// Layer 1 — Functional Architecture',
      layer1Body: 'Everything that powers the app: Dashboard, Habit Tracker, Projects, Reading, Workout, Meal Planner, Finance, Analytics, Settings.',
      layer2Label: '// Layer 2 — Emotional Architecture',
      layer2Body: 'Everything that makes it an experience: Living Garden, Bloom Spirit, Personal Bloom, Seasons, Growth Insights, Archetypes, World Building.',
      sec3Title: 'Creation process',
      sec3P1: 'Born from observing how task apps treat life as a checklist, BloomOS flips the question: <strong>how do you represent human growth?</strong>',
      sec3P2: 'Currently in design system and information architecture—every flow, metaphor and transition earns its place before code.',
      sec4Title: 'Next steps',
      step1Title: 'Complete design system',
      step1Body: 'Define tokens, components, interaction patterns and micro-animations across both layers.',
      step2Title: 'Interactive prototype',
      step2Body: 'Build a clickable Figma prototype for Living Garden and Habit Tracker.',
      step3Title: 'MVP development',
      step3Body: 'Ship the functional layer first, then progressively layer in the emotional experience.'
    }
  },

  game_bloomos: {
    it: {
      pageTitle: 'Nuovo Gioco | Portfolio',
      projNum: 'Progetto 05',
      projSubtag: 'Game · In corso',
      projTitle: 'Nuovo Gioco',
      projTagline: 'Evoluzione del gioco di tesi, con una filosofia narrativa ispirata a BloomOS. La meccanica è la crescita — il mondo cambia mentre il personaggio evolve.',
      phMain: 'Schermata di gioco<br>— aggiungi screenshot —',
      phGif: 'Gameplay loop<br>— aggiungi gif —',
      phMap: 'Mappa / mondo<br>— aggiungi immagine —',
      sidebarStatusLabel: 'Stato',
      sidebarStatusValue: 'In corso — fase concept',
      sidebarTechLabel: 'Tecnologie',
      sidebarInspirationLabel: 'Ispirazione',
      sidebarInspirationValue: 'Gioco di tesi + BloomOS',
      sec1Title: 'Obiettivo',
      sec1P1: "Questo progetto nasce dall'incrocio di due esperienze precedenti: le meccaniche costruite nel gioco di tesi e la filosofia di BloomOS. L'idea è semplice: <strong>fare del gioco un luogo dove la crescita del personaggio rispecchia una crescita reale.</strong>",
      sec1P2: 'Non un gioco di livelli da completare, ma un mondo che si espande insieme al giocatore — attraverso archetipi, stagioni, scelte narrative che cambiano il territorio.',
      sec2Title: 'Filosofia di design',
      insightLabel: '// da BloomOS al gioco',
      insightBody: 'BloomOS trasforma dati e abitudini in una storia personale. Questo gioco fa lo stesso — ma in forma interattiva e narrativa. Gli archetipi di BloomOS diventano classi o percorsi del personaggio. Le stagioni diventano cicli di gioco. Il giardino interiore diventa il mondo.',
      sec2P1: 'La connessione tra i due progetti non è superficiale: è strutturale. Entrambi parlano di crescita come processo non lineare, con ricadute, scoperte, momenti di fioritura.',
      sec3Title: 'Processo di creazione',
      sec3P1: 'Il punto di partenza è il gioco di tesi: meccaniche funzionanti, ambiente Godot già conosciuto, GDScript familiare. Da lì, il salto qualitativo è narrativo prima che tecnico.',
      sec3P2: 'La fase attuale è di <strong>concept e narrative design</strong> — definire la storia, gli archetipi, la struttura del mondo prima di costruire nuovi livelli.',
      sec4Title: 'Prossimi step',
      step1Title: 'Narrative design completo',
      step1Body: 'Definire storia, archetipi, struttura del mondo e come le scelte del giocatore cambiano il territorio.',
      step2Title: 'Nuovi livelli e nemici',
      step2Body: 'Costruire su Godot i nuovi ambienti, con nemici che rispecchiano diversi tipi di ostacolo narrativo.',
      step3Title: 'Introduzione e storia',
      step3Body: 'Aggiungere la sequenza iniziale che contestualizza il mondo e introduce il personaggio.',
      step4Title: 'Integrazione AI',
      step4Body: 'Usare AI per generare dialoghi adattativi o comportamenti dei personaggi secondari basati sulle scelte del giocatore.'
    },
    en: {
      pageTitle: 'New Game | Portfolio',
      projNum: 'Project 05',
      projSubtag: 'Game · In progress',
      projTitle: 'New Game',
      projTagline: 'Evolution of the thesis game with a narrative philosophy inspired by BloomOS. Growth is the core mechanic—the world shifts as the character evolves.',
      phMain: 'Gameplay screen<br>— add screenshot —',
      phGif: 'Gameplay loop<br>— add gif —',
      phMap: 'Map / world<br>— add image —',
      sidebarStatusLabel: 'Status',
      sidebarStatusValue: 'In progress — concept phase',
      sidebarTechLabel: 'Technologies',
      sidebarInspirationLabel: 'Inspiration',
      sidebarInspirationValue: 'Thesis game + BloomOS',
      sec1Title: 'Goal',
      sec1P1: 'Born from two earlier projects: thesis game mechanics and the BloomOS philosophy. The idea is simple: <strong>make the game a space where character growth mirrors real growth.</strong>',
      sec1P2: 'Not just levels to clear, but a world expanding alongside the player through archetypes, seasons and narrative choices.',
      sec2Title: 'Design philosophy',
      insightLabel: '// from BloomOS to game',
      insightBody: 'BloomOS turns data and habits into a personal story. This game does the same in an interactive narrative form: archetypes become paths, seasons become cycles, the inner garden becomes the world.',
      sec2P1: 'The link is structural rather than cosmetic: both treat growth as a non-linear process with setbacks, discoveries and breakthroughs.',
      sec3Title: 'Creation process',
      sec3P1: 'Starting from working Godot mechanics and familiar GDScript, the first leap is narrative rather than purely technical.',
      sec3P2: 'Currently in <strong>concept and narrative design</strong>—defining story, archetypes and world structure before building new levels.',
      sec4Title: 'Next steps',
      step1Title: 'Full narrative design',
      step1Body: 'Define story, archetypes, world structure and how choices reshape the map.',
      step2Title: 'New levels and enemies',
      step2Body: 'Build new Godot environments with enemies reflecting distinct narrative obstacles.',
      step3Title: 'Intro and lore',
      step3Body: 'Add the opening sequence that grounds the world and introduces the character.',
      step4Title: 'AI integration',
      step4Body: 'Use AI for adaptive dialogue or NPC behavior driven by player choices.'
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

  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.dataset.i18nAlt;
    if (dict[key] !== undefined) el.alt = dict[key];
  });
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