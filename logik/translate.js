// function changeLanguage(lang) {
//   const text = document.getElementById("textphase");
//   const aboutme = document.getElementById("aboutme");
//   const skills = document.getElementById("skills");
//   const portfolio = document.getElementById("portfolio");

//   if (lang === "de") {
//     aboutme.innerHTML = "Über mich";
//     skills.innerHTML = "Fähigkeiten";
//     portfolio.innerHTML = "Portfolio";
//     text.innerHTML =
//       '<span class="textfarbe">Technologie</span> fasziniert mich – und als angehender <span class="textfarbe">Softwareentwickler</span> liebe ich es, <span class="textfarbe">komplexe Probleme</span> mit <span class="textfarbe">kreativen und effizienten Lösungen</span> zu meistern. Mit einem starken Fokus auf <span class="textfarbe">sauberen Code</span> und <span class="textfarbe">moderne Technologien</span> entwickle ich <span class="textfarbe">innovative Anwendungen</span>, die nicht nur funktional, sondern auch benutzerfreundlich sind. Mein Ziel ist es, mich ständig weiterzuentwickeln und mit jeder Zeile Code <span class="textfarbe">nachhaltige und zukunftsorientierte Software</span> zu schaffen.';
//   } else if (lang === "en") {
//     aboutme.innerHTML = "about me";
//     skills.innerHTML = "skills";
//     portfolio.innerHTML = "portfolio";
//     text.innerHTML =
//       'Technology fascinates me – and as an aspiring <span class="textfarbe">software developer</span>, I love solving <span class="textfarbe">complex problems</span> with <span class="textfarbe">creative and efficient solutions</span>. With a strong focus on <span class="textfarbe">clean code</span> and <span class="textfarbe">modern technologies</span>, I develop <span class="textfarbe">innovative applications</span> that are not only functional but also user-friendly. My goal is to continuously develop myself and create <span class="textfarbe">sustainable and future-oriented software</span> with every line of code.';
//   }
// }

// document.getElementById("de-btn").addEventListener("click", function () {
//   changeLanguage("de");
// });

// document.getElementById("en-btn").addEventListener("click", function () {
//   changeLanguage("en");
// });
// logik/translate.js
// Robustes Übersetzungs-Skript: unterstützt data-i18n und Fallback-Selektoren/IDs.
// Speichert gewählte Sprache in localStorage und setzt <html lang="...">.

const translations = {
  de: {
    // Navigation
    nav_aboutme: "Über mich",
    nav_skills: "Fähigkeiten",
    nav_portfolio: "Portfolio",
    nav_contact: "Kontakt",

    // Titel / Hero
    titel: "Softwareentwickler",
    textphase:
      'Ob <span class="textfarbe">Webseite</span>, <span class="textfarbe">App</span> oder andere <span class="textfarbe">Softwareprojekte</span> – als angehender <span class="textfarbe">Softwareentwickler</span> finde ich es spannend, <span class="textfarbe">komplexe Probleme</span> <span class="textfarbe"> effizient</span> zu lösen. Dazu habe ich einen starken Fokus auf <span class="textfarbe">cleanen Code</span>, <span class="textfarbe">guter Softwarearchitektur</span> und <span class="textfarbe">Benutzerfreundlichkeit</span>. Mein Ziel ist es, mich stetig weiterzuentwickeln und aus jeder Zeile Code zu lernen.',

    // Über mich
    uebermich_heading: "Über mich",
    uebermich_text:
      "Mein Name ist <strong>Niko Lerch</strong> und ich bin 26 Jahre alt." +
      '<p class="textportfolio">Ich befinde mich zurzeit in einer Umschulung zum Fachinformatiker für Anwendungsentwicklung, welche ich bei dem Umschulungsträger <span class="textfarbe"><a href="https://cdemy.de/" class="textfarbe" target="_blank" rel="noopener">Cdemy GmbH</a></span> absolviere.<br />Im Rahmen meiner Umschulung habe ich die Programmiersprache <span class="textfarbe">Dart</span> und das Framework <span class="textfarbe">Flutter</span> erlernt und arbeite damit an der internen Teilnehmerverwaltung sowie der Teilnehmer-App.<br />  Mein Schwerpunkt liegt auf <span class="textfarbe">plattformübergreifender Entwicklung</span>, wodurch ich Anwendungen für Web, Mobile und Windows realisiere – sowohl im Frontend als auch im Backend.</p>',

    // Skills / Portfolio
    skills_heading: "Fähigkeiten",
    portfolio_heading: "Portfolio",

    // Projekt 1 (Trainings-Tracking)
    project1_html:
      '<h3 class="textfarbe">Trainings-Tracking-App</h3>' +
      '<p class="textportfolio">Die App beinhaltet das Tracken von Trainingseinheiten mit Fokus auf individuelle Übungen, die man selbst anlegen kann. Weiteres zur App:</p>' +
      "<ul>" +
      "<li>⚡ <strong>EMOM-Funktion</strong> (Every Minute On the Minute)</li>" +
      "<li>🔢 <strong>Zähler</strong> für Wiederholungen</li>" +
      "<li>📊 <strong>Statistiken & Verlaufs-History</strong></li>" +
      "<li>⚙️ <strong>Lokale Speicherung</strong> mit SQLite</li>" +
      "<li>🔄 <strong>Sprache</strong> (Deutsch/Englisch) und <strong>Gewichtseinheit</strong> (kg/lbs) können flexibel gewechselt werden</li>" +
      '<li>🛠️ <strong>Entwickelt mit <span class="textfarbe">Flutter</span> & <span class="textfarbe">Dart</span></strong></li>' +
      "</ul>" +
      '<p class="textportfolio">Alles bleibt lokal in SQLite – offline nutzbar und die Daten sind nur für einen selbst sichtbar.  😎</p>',

    project1_alts: [
      "Dashboard",
      "Menü",
      "Training",
      "Übung hinzufügen",
      "Einzelnes Training",
      "Übungshistory",
      "Übungen",
      "EMOM",
      "Zähler",
      "Statistiken",
      "Detaillierte Statistiken",
      "Einstellungen",
    ],

    // Projekt 2 (Lern-App)
    project2_html:
      '<h3 class="textfarbe">Lern-App für Fachinformatiker (AP1)</h3>' +
      '<p class="textportfolio">Es handelt sich hierbei um eine plattformübergreifende Lernapp für Fachinformatiker, die sich auf die Abschlussprüfung Teil 1 (AP1) vorbereiten möchten. Die App befindet sich noch in der Entwicklung und wird mit <span class="textfarbe">Dart</span> und <span class="textfarbe">Flutter</span> entwickelt, während <span class="textfarbe">Supabase</span> das Backend bereitstellt. Ziel ist es, angehende Fachinformatiker zusätzlich auf die AP1 vorzubereiten und unterschiedliche Lerntypen zu berücksichtigen.</p><p class="textportfolio">Hier sehen Sie einen kleinen Einblick in die App.</p>',

    project2_alts: [
      "Startscreen Login",
      "Startseite / Quiz",
      "Testfrage / Auswertung",
      "Lernfelder",
      "Sektion",
    ],
    impressum_heading: "Impressum",
    impressum_name_label: "Name:",
    impressum_address_label: "Anschrift:",
    impressum_email_label: "E-Mail:",
    impressum_privacy:
      'Weitere Informationen zum Datenschutz finden Sie <a href="datenschutz.html" class="textfarbe">hier</a>.',
    consent_text:
      'Ich habe die <a href="datenschutz.html" class="textfarbe" target="_blank">Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Daten zu.',
    // Kontakt / Formular
    contacttitle: "Kontakt",
    submit: "Absenden",
    name: "Name",
    email: "E-Mail",
    subject: "Betreff",
    message: "Deine Nachricht...",
    consent_text:
      'Ich habe die <a href="datenschutz.html" class="textfarbe" target="_blank">Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Daten zu.',
    char_count: "{max} Zeichen verbleibend",
  },

  en: {
    // Navigation
    nav_aboutme: "About me",
    nav_skills: "Skills",
    nav_portfolio: "Portfolio",
    nav_contact: "Contact",

    // Titel / Hero
    titel: "Software Developer",
    textphase:
      'Whether <span class="textfarbe">website</span>, <span class="textfarbe">app</span> or other <span class="textfarbe">software projects</span> – as an aspiring <span class="textfarbe">software developer</span>, I find it exciting to solve <span class="textfarbe">complex problems efficiently</span>. I also have a strong focus on <span class="textfarbe">clean code</span>, <span class="textfarbe">good software architecture</span> and <span class="textfarbe">user-friendliness</span>. My goal is to continuously improve and learn from every line of code.',
    // Über mich (English)
    uebermich_heading: "About me",
    uebermich_text:
      "My name is <strong>Niko Lerch</strong> and I am 26 years old.<br />" +
      '<p class="textportfolio">I am currently undergoing a retraining program to become an <span class="textfarbe">IT Specialist in Application Development</span>, which I am completing at the training provider <span class="textfarbe"><a href="https://cdemy.de/" class="textfarbe" target="_blank" rel="noopener">Cdemy GmbH</a></span>.<br />As part of my retraining, I have learned the programming language <span class="textfarbe">Dart</span> and the framework <span class="textfarbe">Flutter</span> and am working with them on the internal participant management system as well as the participant app.<br />My focus is on <span class="textfarbe">cross-platform development</span>, allowing me to create applications for Web, Mobile, and Windows – both on the frontend and the backend.</p>',

    // Skills / Portfolio
    skills_heading: "Skills",
    portfolio_heading: "Portfolio",

    // Projekt 1 (Training app) English
    project1_html:
      '<h3 class="textfarbe">Training Tracking App</h3>' +
      '<p class="textportfolio">The app allows tracking training sessions with a focus on custom exercises that you can create yourself. More about the app:</p>' +
      "<ul>" +
      "<li>⚡ <strong>EMOM function</strong> (Every Minute On the Minute)</li>" +
      "<li>🔢 <strong>Counter</strong> for repetitions</li>" +
      "<li>📊 <strong>Statistics & history</strong></li>" +
      "<li>⚙️ <strong>Local storage</strong> with SQLite</li>" +
      "<li>🔄 <strong>Language</strong> (English/German) and <strong>Weight Unit</strong> (kg/lbs) can be switched flexibly</li>" +
      '<li>🛠️ <strong>Built with <span class="textfarbe">Flutter</span> & <span class="textfarbe">Dart</span></strong></li>' +
      "</ul>" +
      '<p class="textportfolio">Everything stays local in SQLite — offline usable and visible only to you. 😎</p>',

    project1_alts: [
      "Dashboard",
      "Menu",
      "Training",
      "Add exercise",
      "Single training",
      "Exercise history",
      "Exercises",
      "EMOM",
      "Counter",
      "Statistics",
      "Detailed statistics",
      "Settings",
    ],

    // Projekt 2 (Learning app) English
    project2_html:
      '<h3 class="textfarbe">Learning App for IT Specialists (AP1)</h3>' +
      '<p class="textportfolio">This is a cross-platform learning app for IT specialists preparing for the final exam Part 1 (AP1). The app is still under development and is built with <span class="textfarbe">Dart</span> and <span class="textfarbe">Flutter</span>, while <span class="textfarbe">Supabase</span> provides the backend. The goal is to further support aspiring IT specialists in preparing for the AP1 and to accommodate different learning styles.</p><p class="textportfolio">Here is a small preview of the app.</p>',

    project2_alts: [
      "Login / Start screen",
      "Start / Quiz",
      "Question / Evaluation",
      "Learning fields",
      "Section",
    ],
    impressum_heading: "Legal Notice",
    impressum_name_label: "Name:",
    impressum_address_label: "Address:",
    impressum_email_label: "E-mail:",
    impressum_privacy:
      'For more information on data protection, see <a href="privacy.html" class="textfarbe">here</a>.',
    consent_text:
      'I have read the <a href="privacy.html" class="textfarbe" target="_blank">Privacy Policy</a> and consent to the processing of my data.',
    // Kontakt / Formular
    contacttitle: "Contact",
    submit: "Send",
    name: "Name",
    email: "E-mail",
    subject: "Subject",
    message: "Your message...",
    consent_text:
      'I have read the <a href="privacy.html" class="textfarbe" target="_blank">Privacy Policy</a> and consent to the processing of my data.',
    char_count: "{max} characters remaining",
  },
};

function t(lang, key) {
  return translations[lang] && translations[lang][key]
    ? translations[lang][key]
    : null;
}

function applyTranslations(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = t(lang, key);
    if (!value) return;
    const tag = el.tagName.toLowerCase();
    if (tag === "input" || tag === "textarea") {
      el.placeholder = value;
    } else {
      el.innerHTML = value;
    }
  });

  const mapping = [
    {
      sel: '.header-link[href="#aboutme"]',
      key: "nav_aboutme",
      useHtml: false,
    },
    { sel: '.header-link[href="#skills"]', key: "nav_skills", useHtml: false },
    {
      sel: '.header-link[href="#portfolio"]',
      key: "nav_portfolio",
      useHtml: false,
    },
    {
      sel: '.header-link[href="#contact"]',
      key: "nav_contact",
      useHtml: false,
    },

    { sel: "#titel", key: "titel", useHtml: false },
    { sel: "#textphase", key: "textphase", useHtml: true },

    { sel: "#überschriftübermich", key: "uebermich_heading", useHtml: false },
    { sel: "#übermich-text", key: "uebermich_text", useHtml: true },

    { sel: "#überschriftfähigkeiten", key: "skills_heading", useHtml: false },
    { sel: "#überschriftportfolio", key: "portfolio_heading", useHtml: false },
  ];

  mapping.forEach(({ sel, key, useHtml }) => {
    const els = document.querySelectorAll(sel);
    if (!els || els.length === 0) return;
    els.forEach((el) => {
      const val = t(lang, key);
      if (!val) return;
      if (useHtml) el.innerHTML = val;
      else el.textContent = val;
    });
  });

  const projectTextEls = document.querySelectorAll(
    ".project-card .project-text"
  );
  if (projectTextEls.length > 0) {
    if (t(lang, "project1_html") && projectTextEls[0]) {
      projectTextEls[0].innerHTML = t(lang, "project1_html");
    }
    if (t(lang, "project2_html") && projectTextEls[1]) {
      projectTextEls[1].innerHTML = t(lang, "project2_html");
    }
  }

  const trainingImgs = document.querySelectorAll(
    ".training-swiper .swiper-slide img"
  );
  if (trainingImgs.length && t(lang, "project1_alts")) {
    const alts = t(lang, "project1_alts");
    trainingImgs.forEach((img, i) => {
      if (alts[i]) img.alt = alts[i];
    });
  }
  const learnImgs = document.querySelectorAll(
    ".learn-swiper .swiper-slide img"
  );
  if (learnImgs.length && t(lang, "project2_alts")) {
    const alts2 = t(lang, "project2_alts");
    learnImgs.forEach((img, i) => {
      if (alts2[i]) img.alt = alts2[i];
    });
  }

  const contactH2 = document.querySelector("#contact .contact-card h2");
  if (contactH2 && t(lang, "contacttitle"))
    contactH2.textContent = t(lang, "contacttitle");

  const submitBtn = document.getElementById("submit-btn");
  if (submitBtn && t(lang, "submit")) submitBtn.textContent = t(lang, "submit");

  const nameInput = document.querySelector('input[name="name"]');
  if (nameInput && t(lang, "name")) nameInput.placeholder = t(lang, "name");

  const emailInput = document.querySelector('input[name="email"]');
  if (emailInput && t(lang, "email")) emailInput.placeholder = t(lang, "email");

  const messageTextarea = document.getElementById("message");
  if (messageTextarea && t(lang, "message"))
    messageTextarea.placeholder = t(lang, "message");

  const charCountEl = document.getElementById("char-count");
  if (charCountEl) {
    const max = messageTextarea
      ? messageTextarea.getAttribute("maxlength") || "500"
      : "500";
    const template = t(lang, "char_count") || "{max} characters remaining";
    charCountEl.textContent = template.replace("{max}", max);
  }

  // Setze html lang-Attribut (Barrierefreiheit / SEO)
  document.documentElement.lang = lang;
}

// Wrapper, speichert Auswahl
function changeLanguage(lang) {
  if (!translations[lang]) {
    console.warn("Language not supported:", lang);
    return;
  }
  localStorage.setItem("siteLang", lang);
  applyTranslations(lang);
  // Optional: optische Hervorhebung für aktive Buttons
  document.querySelectorAll(".language-btn").forEach((b) => {
    const bLang = (b.dataset.lang || b.textContent || "").trim().toLowerCase();
    b.classList.toggle("active-lang", bLang === lang);
  });
}

// Language button handling: unterstützt data-lang oder Text ("DE"/"EN")
function initLanguageButtons() {
  document.querySelectorAll(".language-btn").forEach((btn) => {
    // fallback: nutze data-lang wenn vorhanden, sonst Text ("DE"/"EN")
    const btnLang = (btn.dataset.lang || btn.textContent || "")
      .trim()
      .toLowerCase();
    btn.addEventListener("click", () => {
      // normalize to 'de' or 'en'
      const normalized = btn.dataset.lang
        ? btn.dataset.lang.toLowerCase()
        : btnLang;
      if (["de", "en"].includes(normalized)) changeLanguage(normalized);
      else {
        // Versuch: falls Button "DE" oder "EN" in Großbuchstaben
        const txt = (btn.textContent || "").trim().toLowerCase();
        changeLanguage(txt === "de" ? "de" : txt === "en" ? "en" : "en");
      }
    });
  });
}

// Initialisierung beim Laden
document.addEventListener("DOMContentLoaded", () => {
  initLanguageButtons();
  const saved = localStorage.getItem("siteLang");
  const defaultLang =
    saved ||
    (navigator.language && navigator.language.startsWith("de") ? "de" : "en");
  changeLanguage(defaultLang);
});


