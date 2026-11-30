//=================================
// SECTION TITLE SCROLL REVEAL
//=================================
const sectionTitles = document.querySelectorAll(".section-title");

if ("IntersectionObserver" in window){
  const titleObserver = new IntersectionObserver(
    (entries, observer) =>{
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.25,
    rootMargin: "0px 0px -40px 0px",
  }
);
  sectionTitles.forEach((title) => titleObserver.observe(title));
} else {
  sectionTitles.forEach((title) => title.classList.add("visible"));
}

//=================================
// HEADER AND SETTING PANEL
//=================================
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Settings panel
const settingsButton = document.getElementById("settings-button");
const settingsPanel = document.getElementById("settings-panel");
const closeButton = document.getElementById("close-button");

function openSettings() {
  settingsPanel.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeSettings() {
  settingsPanel.classList.remove("open");
  document.body.style.overflow = "";
}

if (settingsButton && settingsPanel && closeButton) {
  settingsButton.addEventListener("click", openSettings);
  closeButton.addEventListener("click", closeSettings);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSettings();
    }
  });

  document.addEventListener("click", (event) => {
    const clickedInsidePanel = settingsPanel.contains(event.target);
    const clickedSettingsButton = settingsButton.contains(event.target);

    if (
      settingsPanel.classList.contains("open") &&
      !clickedInsidePanel &&
      !clickedSettingsButton
    ) {
      closeSettings();
    }
  });
}

//================================
// SETTINGS PANEL FUNCTIONALITY
//===============================
const lightThemeBtn = document.getElementById("light-theme");
const darkThemeBtn = document.getElementById("dark-theme");

function updateThemeButtons(theme) {
  lightThemeBtn?.classList.toggle("active-theme", theme === "light");
  darkThemeBtn?.classList.toggle("active-theme", theme === "dark");
}

function applyTheme(theme) {
  document.body.classList.toggle("dark-theme", theme === "dark");
  localStorage.setItem("theme", theme);
  updateThemeButtons(theme)
}

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  applyTheme(savedTheme);
} else {
  applyTheme("light");
}

lightThemeBtn?.addEventListener("click", () => applyTheme("light"));
darkThemeBtn?.addEventListener("click", () => applyTheme("dark"));

//================================
// LANGUAGE SWITCHING
//===============================
const translations = {
  en: {
    // navigation
    navHome: "Home",
    navProjects: "Projects",
    navSkills: "Skills",
    navAbout: "About",
    navContact: "Contact",
    downloadCv: "Download CV",


    // setting panel
    settingsTitle: "Settings",
    languageLabel: "Language",
    themeLabel: "Theme",



    // home section
    heroSubtitle: "Junior Full-Stack Developer • IT Support Specialist",
    heroSubLang: "English • German • Italian",
    heroDescription: "Turning ideas into clean, accessible and user-focused digital solutions.",
    viewProjects: "View projects",
   
    // about section
    aboutTitle: "About Me",
    aboutIntro:`
    I'm a Junior Full-Stack Developer with a background in visual arts
              and a passion for creating elegant, accessible and user-focused
              digital experiences. My journey combines creativity,
              problem-solving and a growing technical skill set in web
              development and IT support.`,
    aboutReadMore:"Read More",
    aboutParagraph1:`
    After completing my Full-Stack Web Development training at
                  Code Factory Vienna, I have been building responsive
                  interfaces, experimenting with interactive UI animations and
                  strengthening my understanding of modern frontend and backend
                  technologies.`,
    aboutParagraph2:`
    I enjoy transforming ideas into clean and maintainable
                  solutions, paying attention not only to functionality but also
                  to visual harmony, usability and detail. My artistic
                  background helps me approach development with a strong sense
                  of composition, color and user experience.`,
    aboutCurrentFocus: "Current Focus",
    focusLabel: "Focus",
    focusContent: "Frontend • UI/UX • Responsive Design",
    learningLabel:"Currently Learning",
    learningContent: "Power Platform • German C1",
    goalLabel:"Goal",
    goalContent: "Contribute to meaningful digital products and continue growing as a web developer.",
    
 

    // projects section
    // * incoming issue
    incomingIssueLabel: "Incoming Issue",
    projectTitle7:  "Japanese Restaurant",
    incomingComingSoon: "Coming Soon",
    incomingFigmaLink: "View Figma Concept",

    projectsTitle: "Projects",
    // * issue #6
    projectIssueLabel6: "Issue #06",
    projectTitle6: "Portfolio",
    projectStack6: "HTML • CSS • JavaScript",
    projectExpandedTitle6: "Developer Portfolio",
    projectDescription6: "A responsive personal portfolio built from scratch using semantic HTML, modern CSS and vanilla JavaScript, featuring multilingual content, theme switching and interactive UI components.",
    projectChallenges: "Challenges & solutions",
    projectChallengesParagraph6: "Building the portfolio without a framework required careful management of responsive layout, animations and interactive components. I also implemented multilingual content and light/dark theme switching using JavaScript and local storage.",
    liveDemo: "Live Demo",
    metaStatusLabel: "Status",
    metaRoleLabel: "Role",
    metaStackLabel: "Tech Stack",
    projectStatus6: "Completed",
    projectRole6: "Frontend Development",

    // * issue #5
    projectIssueLabel5: "Issue #05",
    projectTitle5: "Adoption Platform",
    projectStack5: "PHP • CSS • MySQL • Bootstrap • Session-Management",
    projectExpandedTitle5: "Animal Adoption Platform",
    projectDescription5: "A web application for managing animal adoption data, with PHP backend, MySQL database and responsive Bootstrap interface.",
    projectChallengesParagraph5: "The project required connecting the PHP application to a relational database and implementing dynamic data management. I also worked with sessions, CRUD functionality and responsive Bootstrap components.",
    projectStatus5: "Completed",
    projectRole5: "Full-Stack Development",


    
    // * issue #4
    projectIssueLabel4: "Issue #04",
    projectTitle4: "E-Commerce",
    projectStack4: "HTML • CSS • TypeScript • Angular • Bootstrap",
    projectExpandedTitle4: "Famazon- Webshop SPA",
    projectDescription4: "A single-page webshop developed with Angular and TypeScript, featuring dynamic product browsing, client-side routingand a responsive Bootstrap interface.",
    projectChallengesParagraph4: "The main challange was building a dynamic single-page application with Angular while managing navigation and reusable components. Typescript and Angular routing were used to structure the applicaiton and provide a smooth user experience.",
    projectStatus4: "Completed",
    projectRole4: "Frontend Development",


    
    // * issue #3
    projectIssueLabel3: "Issue #03",
    projectTitle3: "Media Library",
    projectStack3: "PHP • MySQL • HTML • CSS • Bootstrap",
    projectExpandedTitle3: "Library - Full Stack Media Management",
    projectDescription3: "A full-stack media management application with PHP and MySQL for managing and displaying library content, including search, detail views and CRUD functionality.",
    projectChallengesParagraph3: "The project involeved designing relational database structures, connecting the PHP backend to MySQL and implementing dynamic queries and CRUD functionality. I also developed detail pages and search functionality for managing media data.",
    projectStatus3: "Completed",
    projectRole3: "Full-Stack Development",


    
    // * issue #2
    projectIssueLabel2: "Issue #02",
    projectTitle2: "Event Manager",
    projectStack2: "PHP • Symfony • Twig • JavaScript • CSS",
    projectExpandedTitle2: "Event Management",
    projectDescription2: "A responsive event management applicaton built with Symfony, featuring CRUD functionality for events, database integration and filtering by event type through URL parameters.",
    projectChallengesParagraph2: "Implementing CRUD operations and connecting the Symfony application to the database required careful handling of forms, routes and entity data. I also implemented event-type filtering using URL parameters to make the filtering state sharable.",
    projectStatus2: "Completed",
    projectRole2: "Full-Stack Development",


    
    // * issue #1
    projectIssueLabel1: "Issue #01",
    projectTitle1: "Lorem ipsum dolor",
    projectStack1: "",
    projectExpandedTitle1: "",
    projectDescription1: "",
    projectChallengesParagraph1: "",
    projectStatus1: "Completed",
    projectRole1: "Frontend Development",


    // skills section
    skillsTitle: "Skills",
    frontendTitle: "Frontend",
    frontendSkill: "Responsive Web Design",
    backendTitle:"Backend",
    backendSkill: "REST APIs",
    databasesTitle:"Databases",
    toolsTitle: "Tools",
    skillHint: "Click to reveal technologies",

    // contact section
    contactTitle: "Contact",
    contactText: "I'm currently open to opportunities as a Junior Web Developer,Full-Stack Developer or IT Support Specialist. If you'd like to collaborate, discuss a project or simply connect, I'd be happy to hear from you.",

    // footer
    footerRights:"© 2026 Maria Misa Owusu. All rights reserved.",
    

  },

  de: {
    // navigation
    navHome: "Startseite",
    navProjects: "Projekte",
    navSkills: "Fähigkeiten",
    navAbout: "Über mich",
    navContact: "Kontakt",
    downloadCv: "Lebenslauf herunterladen",


    // setting panel
    settingsTitle: "Einstellungen",
    languageLabel: "Sprache",
    themeLabel: "Design",


    // home section
    heroSubtitle: "Junior Full-Stack-Entwicklerin • IT-Support-Spezialistin",
    heroSubLang: "Deutsch • Italienisch • Englisch",
    heroDescription: "Ich verwandle Ideen in saubere, barrierefreie und benutzerorientierte digitale Lösungen.",
    viewProjects: "Projekte anzeigen",



    // about section
    aboutTitle: "Über mich",
    aboutIntro:"Ich bin Junior Full-Stack Developer mit einem Hintergrund in visueller Kunst und einer Leidenschaft für elegante, barrierefreie und benutzerorientierte digitale Erlebnisse. Mein Weg verbindet Kreativität, Problemlösung und ein stetig wachsendes technisches Know-how in Webentwicklung und IT-Support.",
    aboutReadMore:"Mehr Lesen",
    aboutParagraph1:"Nach meiner Ausbildung zur Full-Stack-Webentwicklerin bei Code Factory Vienna ich responsive Benutzeroberflächen entwickelt, mit interaktiven UI-Animation experimentiert und mein Verständnis moderner Frontend- und Backend-Technologien vertieft.",
    aboutParagraph2:"Es macht mir Freude, Ideen in saubere und wartbare Lösungen umzusetzen und dabei nicht nur auf Funktionalität, sondern auch auf visuelle Harmonie, Benutzerfreundlichkeit und Details zu achten. Mein künstlerischer Hintergrund hilft mir dabei, Entwicklung mit einem ausgeprägten Gespür für Komposition, Farbe und User Experience anzugehen.",
    aboutCurrentFocus: "Aktueller Fokus",
    focusLabel: "Fokus",
    focusContent: "Frontend • UI/UX • Responsives Webdesign",
    learningLabel:"Derzeit lerne ich",
    learningContent: "Power Platform • Deutsch C1",
    goalLabel:"Ziel",
    goalContent: "An sinnvollen digitalen Produkten mitwirken und mich kontinuerlich als Webentwicklerin weiterentwickeln.",

    // projects section
    projectsTitle: "Projekte",

    // * incoming issue
    incomingIssueLabel: "Kommende Ausgabe",
    projectTitle7:  "Japanisches Restaurant Web-App",
    incomingComingSoon: "Demnächst",
    incomingFigmaLink: "Figma-Konzept ansehen",
    
    
    // * issue #6
    projectIssueLabel6: "Ausgabe Nr. 06",
    projectTitle6: "Portfolio",
    projectStack6: "HTML • CSS • JavaScript",
    projectExpandedTitle6: "Developer Portfolio",
    projectDescription6: "Ein responsives persönliches Portfolio, das mit semantischem HTML, modernem CSS und Vanilla JavaScript von Grund auf entwickelt wurde. Es bietet mehrsprachige Inhalte, einen Hell-/Dunkelmodus und interaktive UI-Komponenten.",
    projectChallenges: "Herausforderungen & Lösungen",
    projectChallengesParagraph6: "Die Entwicklung ohne Framework erforderte eine sorgfältige Umsetzung responsiver Layouts, Animationen und interaktiver Komponenten. Zusätzlich wurden mehrsprachige Inhalte sowie ein Hell-/Dunkelmodus mit JavaScript und localStorage implementiert.",
    liveDemo: "Live-Demo",
    metaStatusLabel: "Status",
    metaRoleLabel: "Rolle",
    metaStackLabel: "Tech-Stack",
    projectStatus6: "Abgeschlossen",
    projectRole6: "Frontend-Entwicklung",



    // * issue #5
    projectIssueLabel5: "Ausgabe Nr. 05",
    projectTitle5: "Adoptionsplattform",
    projectStack5: "PHP • CSS • MySQL • Bootstrap • Session-Management",
    projectExpandedTitle5: "Tiervermittlungsplattform",
    projectDescription5: "Eine Webanwendung zur Verwaltung von Tiervermittlungsdaten mit einem PHP-Backend, einer MySQL-Datenbank und einer responsiven Benutzeroberfläche mit Bootstrap.",
    projectChallengesParagraph5: "Die Umsetzung erforderte die Anbindung der PHP-Anwendung an eine relationale Datenbank und die dynamische Verwaltung von Daten. Zusätzlich wurden Sessions, CRUD-Funktionalitäten und responsive Bootstrap-Komponenten eingesetzt.",
    projectStatus5: "Abgeschlossen",
    projectRole5: "Full-Stack-Entwicklung",

    
    // * issue #4
    projectIssueLabel4: "Ausgabe Nr. 04",
    projectTitle4: "E-Commerce",
    projectStack4: "HTML • CSS • TypeScript • Angular • Bootstrap",
    projectExpandedTitle4: "Famazon- Webshop SPA",
    projectDescription4: "Ein Single Page Webshop, entwickelt mit Angular und TypeScript, mit dynamischer Produktanzeige, clientseitigem Routing und einer responsiven Benutzeroberfläche mit Bootstrap.",
    projectChallengesParagraph4: "Die größte Herausforderung bestand darin, eine dynamische Single-Page-Anwendung mit Angular zu entwickeln und dabei Navigation und wiederverwendbare Komponenten zu verwalten. TypeScript und Angular Routing wurden eingesetzt, um die Anwendung strukturiert aufzubauen und eine flüssige Benutzerfahrung zu  ermöglichen.",
    projectStatus4: "Abgeschlossen",
    projectRole4: "Frontend-Entwicklung",

    
    // * issue #3
    projectIssueLabel3: "Ausgabe Nr. 03",
    projectTitle3: "Medienbibliothek",
    projectStack3: "PHP • MySQL • HTML • CSS • Bootstrap",
    projectExpandedTitle3: "Bibliothek - Full-Stack-Medienverwaltung",
    projectDescription3: "Eine Full-Stack-Anwendung zur Verwaltung und Anzeige von Bibliotheksinhalten mit PHP und MySQL. Sie umfasst unter anderem Suchfunktionen, Detailseiten und CRUD-Funktionlitäten. ",
    projectChallengesParagraph3: "Zu den Herausforderungen gehörten die  Modellierung der relationalen Datenbank die Anbindung des PHP-Backends an MySQL sowie die Umsetzung dynamischer Abfragen und CRUD-Funktionalitäten. Zusätzlich wurden Detailseiten und Suchfunktionen für die Verwaltung der Mediendaten entwickelt.",
    projectStatus3: "Abgeschlossen",
    projectRole3: "Full-Stack-Entwicklung",

    
    // * issue #2
    projectIssueLabel2: "Ausgabe Nr. 02",
    projectTitle2: "Event-Verwaltung",
    projectStack2: "PHP • Symfony • Twig • JavaScript • CSS",
    projectExpandedTitle2: "Event-Management-Anwendung",
    projectDescription2: "Eine responsive Event-Management-Anwendung, entwickelt mit Symfony.Sie bietet CRUD-Funktionalität zum Erstellen, Anzeigen, Bearbeiten und Löschen von Veranstaltungen sowie eine Datenbankanbindung und Filterung nach Veranstaltungtyp über URL-Parameter.",
    projectChallengesParagraph2: "Die Implementierung der CRUD-Funktionalitäten und die Anbindung der Anwendung an die Datenbank erforderten eine sorgfältige Verarbeitung von Formularen, Routen und Entitätsdaten. Zusätzlich wurde eine Filterung nach Veranstaltungtyp über URL-Parameter umgesetzt, sodass der ausgewählte Filter über die URL teilbar ist.",
    projectStatus2: "Abgeschlossen",
    projectRole2: "",

    
    // * issue #1
    projectIssueLabel1: "Ausgabe Nr. 01",
    projectTitle1: "Lorem ipsum dolor",
    projectStack1: "",
    projectExpandedTitle1: "",
    projectDescription1: "",
    projectChallengesParagraph1: "",
    projectStatus1: "Abgeschlossen",
    projectRole1: "",

    // skills section
    skillsTitle: "Fähigkeiten",
    frontendTitle: "Frontend",
    frontendSkill: "Responsives Webdesign",
    backendTitle:"Backend",
    backendSkill: "REST-APIs",
    databasesTitle:"Datenbanken",
    toolsTitle: "Tools",
    skillHint: "Klicken, um die Technologien anzuzeigen",

    // contact section
    contactTitle: "Kontakt",
    contactText: "Derzeit bin ich offen für berufliche Möglichkeiten als Junior Webentwicklerin, Full-Stack-Entwicklerin oder IT-Support-Spezialistin. Wenn Sie zusammenarbeiten, ein Projekt besprechen oder einfach Kontakt aufnehmen möchten, freue ich mich über Ihre Nachricht.",

    // footer
    footerRights:"© 2026 Maria Misa Owusu. Alle Rechte vorbehalten.",
   
  },

  it: {
    // navigation
    navHome: "Home",
    navProjects: "Progetti",
    navSkills: "Competenze",
    navAbout: "Chi sono",
    navContact: "Contatti",
    downloadCv: "Scarica il CV",


    // setting panel
    settingsTitle: "Impostazioni",
    languageLabel: "Linguaggio",
    themeLabel: "Tema",


    // home section
    heroSubtitle: "Sviluppatrice Full-Stack Junior • Specialista di Supporto IT",
    heroSubLang: "Italiano • Tedesco • Inglese",
    heroDescription: "Trasformo idee in soluzioni digitali pulite, accessibili e orientate all'utente.",
    viewProjects: "Visualizza i progetti",

    
    // about section
    aboutTitle: "Chi sono",
    aboutIntro:"Sono una Junior Full-Stack Developer con un background nelle arti visive e una passione per la creazione di esperienze digitali eleganti, accessibili e orientate all'utente. Il mio percorso unisce creatività, problem solving e competenze tecniche in continua crescita nel campo dello sviluppo web e del supporto IT.",
    aboutReadMore:"Leggi di più",
    aboutParagraph1:"Dopo aver completato la mia formazione in Full-Stack Web Development presso Code Factory Vienna, ho iniziato a sviluppare interfacce responsive, sperimentare animazioni UI interattive e approfondire la mia conoscenza delle moderne tecnologie frontend e backend.",
    aboutParagraph2:"Mi piace trasformare le idee in soluzioni pulite e facilmente manutenibili, prestando attenzione non solo alla funzionalità, ma anche all'armonia visiva, all'usabilità e ai dettagli. Il mio background artistico mi aiuta ad affrontare lo sviluppo con una forte sensibilità per la composizione, il colore e l'esperienza utente.",
    aboutCurrentFocus: "Focus attuale",
    focusLabel: "Focus",
    focusContent: "Frontend • UI/UX •  Web Design Responsive",
    learningLabel:"Sto imparando",
    learningContent: "Power Platform • Tedesco C1",
    goalLabel:"Obiettivo",
    goalContent: "Contribuire a prodotti digitali significativi e continuare a crescere come sviluppatrice web.",

    // projects section
    projectsTitle: "Progetti",

    // * incoming issue
    incomingIssueLabel: "Edizione in arrivo",
    projectTitle7:  "App Web Ristorante Giapponese",
    incomingComingSoon: "Prossimamente",
    incomingFigmaLink: "Vedi il concept su Figma",


    // * issue #6
    projectIssueLabel6: "Edizione n. 06",
    projectTitle6: "Portfolio",
    projectStack6: "HTML • CSS • JavaScript",
    projectExpandedTitle6: "Developer Portfolio",
    projectDescription6: "Un portfolio personale responsive sviluppato da zero con HTML semantico, CSS moderno e JavaScript vanilla, con contenuti multilingue, modalità chiara/ scura e componenti UI interattivi.",
    projectChallenges: "Sfide e soluzioni",
    projectChallengesParagraph6: "Lo sviluppo senza framework ha richiesto un'attenta gestione dei layout responsive, delle animazioni e dei componenti interrativi. Ho inoltre implementato i contenuti multilingue e la modalità chiara/ scura utilizzando JavaScript e localStorage.",
    liveDemo: "Demo live",
    metaStatusLabel: "Stato",
    metaRoleLabel: "Ruolo",
    metaStackLabel: "Stack tecnologico",
    projectStatus6: "Completato",
    projectRole6: "Sviluppo Frontend",



    // * issue #5
    projectIssueLabel5: "Edizione n. 05",
    projectTitle5: "Piattaforma Adozioni",
    projectStack5: "PHP • CSS • MySQL • Bootstrap • Gestione delle sessioni",
    projectExpandedTitle5: "Piattaforma per l'adozione di animali",
    projectDescription5: "Un'applicazione web per la gestione dei dati relativi all'adozione di animali, con backend PHP, database MySQL e un'interfaccia responsive realizzata con Bootstrap.",
    projectChallengesParagraph5: "Il progetto ha richiesto il collegamento dell'applicazione PHP a un database relazionale e la gestione dinamica dei dati. Ho inoltre lavorato con sessioni, funzionalità CRUD e componenti responsive di Bootstrap.",
    projectStatus5: "Completato",
    projectRole5: "Sviluppo Full-Stack",

    
    // * issue #4
    projectIssueLabel4: "Edizione n. 04",
    projectTitle4: "E-Commerce",
    projectStack4: "HTML • CSS • TypeScript • Angular • Bootstrap",
    projectExpandedTitle4: "Famazon - Webshop SPA",
    projectDescription4: "Un webshop Single-Page sviluppato con Angular e TypeScript, con visualizzazione dinamica dei prodotti, routing lato client e un'interfaccia responsive realizzata con Bootstrap.",
    projectChallengesParagraph4: "La sfida principale è stata sviluppare un'applicazione Single-Page dinamica con Angular, gestendo la navigazione e i componenti riutilizzabili. Ho untilizzato TypeScript e Angular Routing per strutturare l'applicazione e offrire un'esperienza utente fluida.",
    projectStatus4: "Completato",
    projectRole4: "Sviluppo Frontend",

    
    // * issue #3
    projectIssueLabel3: "Edizione n. 03",
    projectTitle3: "Libreria Multimediale",
    projectStack3: "PHP • MySQL • HTML • CSS • Bootstrap",
    projectExpandedTitle3: "Biblioteca - Gestione Full-Stack dei contenuti multimediali",
    projectDescription3: "Un'applicazione Full-Stack sviluppata con PHP e MySQL per la gestione e la visualizzazione dei contenuti di una biblioteca, con funzionalità di ricerca, pagine di dettaglio e operazioni CRUD.",
    projectChallengesParagraph3: "Il progetto ha richiesto la progettazione di una struttura di database relazionale, il collegamento del backend PHP e MySQL e l'implementazione di query dinamiche e funzionalità CRUD. Ho inoltre sviluppato pagine di dettaglio e funzionalità di ricerca per la gestione dei dati multimediali.",
    projectStatus3: "Completato",
    projectRole3: "Sviluppo Full-Stack",

    
    // * issue #2
    projectIssueLabel2: "Edizione n. 02",
    projectTitle2: "Gestione Eventi",
    projectStack2: "PHP • Symfony • Twig • JavaScript • CSS",
    projectExpandedTitle2: "Applicazione per la gestione degli eventi",
    projectDescription2: "Un'applicazione responsive per la gestione di eventi, sviluppata con Symfony. Offre funzionalità CRUD per creare, visualizzare, modificare ed eliminare eventi, oltre all'integrazione con un database e al filteraggio per tipologia di eventi tramite parametri URL.",
    projectChallengesParagraph2: "L'implementazione delle funzionalità  CRUD  e il collegamento dell'applicazione al database hanno richiesto una gestione accurata di form, route e dati delle entità. Ho inoltre implementato il filtraggio per tipologia di evento tramite parametri URL.",
    projectStatus2: "Completato",
    projectRole2: "Sviluppo Full-Stack",

    
    // * issue #1
    projectIssueLabel1: "Edizione n. 01",
    projectTitle1: "Lorem ipsum dolor",
    projectStack1: "",
    projectExpandedTitle1: "",
    projectDescription1: "",
    projectChallengesParagraph1: "",
    projectStatus1: "Completato",
    projectRole1: "",

    // skills section
    skillsTitle: "Competenze",
    frontendTitle: "Frontend",
    frontendSkill: "Web Design Responsive",
    backendTitle:"Backend",
    backendSkill: "API REST",
    databasesTitle:"Database",
    toolsTitle: "Strumenti",
    skillHint: "Clicca per visualizzare le tecnologie",

    // contact section
    contactTitle: "Contatti",
    contactText: "Attualmente sono disponibile per opportunità professionali come Sviluppatrice Web Junior, Sviluppatrice Full-Stack o Specialista di Supporto IT. Se desideri collaborare, discutere un progetto o semplicemente entrare in contatto, sarò felice di ricevere un tuo messaggio.",

    // footer
    footerRights:"© 2026 Maria Misa Owusu. Tutti i diritti riservati.",
   
  },
};

function updateLanguageButtons(lang){
  document.querySelectorAll("#lang-en, #lang-de, #lang-it").forEach((btn) => btn.classList.remove("active-language"));

  document.getElementById(`lang-${lang}`)?.classList.add("active-language");
}

function applyLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[lang]?.[key]) {
      element.textContent = translations[lang][key];
    }
  });
  localStorage.setItem("language", lang);
  updateLanguageButtons(lang);
}

const savedLanguage = 
localStorage.getItem("language") || "en";
applyLanguage(savedLanguage);

document.getElementById("lang-en")?.addEventListener("click", () => {
  applyLanguage("en");
});

document.getElementById("lang-de")?.addEventListener("click", () => {
  applyLanguage("de");
});

document.getElementById("lang-it")?.addEventListener("click", () => {
  applyLanguage("it");
});

//=================================
// PROJECT SECTION
//=================================
const projectPreviews = document.querySelectorAll(".project-preview");
const closeButtons = document.querySelectorAll(".close-project");

const HIDE_THRESHOLD = 430;
const EXPAND_SETTLE_DURATION = 620;
const SHRINK_DURATION = 490;
const COVER_FLIP_DURATION = 600;
const SIBLING_SLIDE_DURATION = 560;

function isAnimating(card) {
  return card.dataset.animating === "true";
}

function slideSiblings(mutate) {
  const cards = document.querySelectorAll(".project-card");
  const firstRects = new Map();
  cards.forEach((card) => firstRects.set(card, card.getBoundingClientRect()));

  mutate();

  cards.forEach((card) => {
    const first = firstRects.get(card);
    const last = card.getBoundingClientRect();
    const deltaX = first.left - last.left;
    const deltaY = first.top - last.top;

    if (Math.abs(deltaX) < 1 && Math.abs(deltaY) < 1) return;

    card.style.transition = "none";
    card.style.setProperty(
      "--card-offset",
      `translate(${deltaX}px, ${deltaY}px)`,
    );

    card.getBoundingClientRect();

    requestAnimationFrame(() => {
      card.style.transition = `transform ${SIBLING_SLIDE_DURATION}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
      card.style.setProperty("--card-offset", "translate(0, 0)");
    });

    card.addEventListener("transitionend", function handler(event) {
      if (event.propertyName !== "transform") return;
      card.style.transition = "";
      card.style.removeProperty("--card-offset");
      card.removeEventListener("transitionend", handler);
    });
  });
}

function openCard(card) {
  if (isAnimating(card) || card.classList.contains("open")) return;
  card.dataset.animating = "true";

  document.querySelectorAll(".project-card.open").forEach((opened) => {
    if (opened !== card) closeCard(opened);
  });

  card.classList.add("flipping");

  setTimeout(() => {
    slideSiblings(() => {
      card.classList.add("open");
    });
    requestAnimationFrame(() => {
      card.classList.remove("flipping");
    });
  }, HIDE_THRESHOLD);

  setTimeout(() => {
    card.dataset.animating = "false";
    card.style.zIndex = "";
    card.scrollIntoView({ behavior: "smooth", block: "start" });
  }, HIDE_THRESHOLD + EXPAND_SETTLE_DURATION);
}

function closeCard(card) {
  if (isAnimating(card) || !card.classList.contains("open")) return;
  card.dataset.animating = "true";
  card.style.zIndex = "50";
  card.classList.add("closing");

  setTimeout(() => {
    slideSiblings(() => {
      card.classList.remove("open");
      card.classList.remove("closing");
    });
  }, SHRINK_DURATION);

  setTimeout(() => {
    card.dataset.animating = "false";
    card.style.zIndex = "";
  }, SHRINK_DURATION + COVER_FLIP_DURATION);
}

projectPreviews.forEach((preview) => {
  preview.addEventListener("click", () => {
    const card = preview.closest(".project-card");

    if (card.classList.contains("incoming-card")){
      return;
    }
    if (card.classList.contains("open")) {
      closeCard(card);
    } else {
      openCard(card);
    }
  });

  preview.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
    const card = preview.closest(".project-card");
      
      if (card.classList.contains("incoming-card")){
      return;
    }
      event.preventDefault();
      preview.click();
    }
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    closeCard(button.closest(".project-card"));
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".project-card.open").forEach(closeCard);
  }
});

projectPreviews.forEach((preview) => {
  preview.insertAdjacentHTML(
    "afterbegin",
    '<span class= "project-page-extra" aria-hidden="true"></span>',
  );
});


//==============================
// PROJECT FILTERS
//==============================
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const categories = card.dataset.category || "";

      if(filter == "all" || categories.includes(filter)){
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

//===============================================================
// SKILLS SECTION: ANIMATION IN ENTRANCE + CLICK-TO-FLIP + HINT)
//===============================================================
const skillsGrid = document.querySelector(".skills-grid");
const skillCards = document.querySelectorAll(".skill-card");

if (skillsGrid) {
  if ("IntersectionObserver" in window) {
    try {
      const fanObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              skillsGrid.classList.add("fanned");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 },
      );
      fanObserver.observe(skillsGrid);
    } catch (err) {
      skillsGrid.classList.add("fanned");
    }
  } else {
    skillsGrid.classList.add("fanned");
  }
}

const HINT_DELAY = 3000;

skillCards.forEach((card) => {
  let hintTimer = setTimeout(() => {
    if (!card.classList.contains("flipped")) {
      card.classList.add("show-hint");
    }
  }, HINT_DELAY);
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
    card.classList.remove("show-hint");
    clearTimeout(hintTimer);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }
  });
});
