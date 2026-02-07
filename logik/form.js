// // Funktion zum Absenden des Formulars via AJAX
// function setupContactForm() {
//   console.log("Setting up contact form...");

//   const form = document.getElementById("contactForm");
//   if (!form) {
//     console.error("Kontaktformular nicht gefunden!");
//     return;
//   }

//   console.log("Contact form found:", form);

//   // Prüfen, ob das Formular bereits initialisiert wurde
//   if (form.getAttribute("data-initialized") === "true") {
//     console.log("Formular wurde bereits initialisiert, überspringe...");
//     return;
//   }

//   console.log("Kontaktformular gefunden, richte AJAX-Handling ein...");

//   // Markiere das Formular als initialisiert
//   form.setAttribute("data-initialized", "true");

//   // Status-Element für Meldungen erstellen
//   let statusElement = document.getElementById("formStatus");
//   if (!statusElement) {
//     statusElement = document.createElement("div");
//     statusElement.id = "formStatus";
//     statusElement.style.display = "none";
//     statusElement.style.marginBottom = "20px";
//     statusElement.style.padding = "10px";
//     statusElement.style.borderRadius = "4px";
//     form.parentNode.insertBefore(statusElement, form);
//   }

//   // Event-Listener für das Absenden hinzufügen
//   form.addEventListener("submit", function (e) {
//     // Verhindere das normale Absenden des Formulars
//     e.preventDefault();
//     console.log("Formular-Absenden abgefangen");

//     // Benutzereingaben abrufen
//     const message = document.getElementById("message").value;
//     const name = document.getElementById("name").value;
//     const email = document.getElementById("email").value;
//     const subject = document.getElementById("subject").value;

//     // Clientseitige Validierung

//     // Validierung für potenziell gefährliche SQL-Injection-Muster
//     const sqlInjectionPattern =
//       /('|"|;|--|\/\*|\*\/|xp_|UNION|SELECT|INSERT|UPDATE|DELETE|DROP|TRUNCATE)/i;

//     if (
//       sqlInjectionPattern.test(message) ||
//       sqlInjectionPattern.test(name) ||
//       sqlInjectionPattern.test(subject)
//     ) {
//       showStatus(
//         "Bitte vermeiden Sie spezielle SQL-Befehle in Ihrer Nachricht.",
//         "error"
//       );
//       return;
//     }

//     // E-Mail-Validierung
//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailPattern.test(email)) {
//       showStatus("Bitte geben Sie eine gültige E-Mail-Adresse ein.", "error");
//       return;
//     }

//     // Mindestlänge für die Nachricht
//     if (message.trim().length < 10) {
//       showStatus(
//         "Ihre Nachricht sollte mindestens 10 Zeichen lang sein.",
//         "error"
//       );
//       return;
//     }

//     // Formular per AJAX absenden (ohne reCAPTCHA)
//     const formData = new FormData(form);

//     // Submit-Button deaktivieren
//     const submitBtn = form.querySelector("button[type='submit']");
//     if (submitBtn) submitBtn.disabled = true;

//     // Meldung "Wird gesendet..." anzeigen
//     showStatus("Nachricht wird gesendet...", "info");

//     fetch(form.action, {
//       method: "POST",
//       body: formData,
//     })
//       .then((response) => response.text())
//       .then((data) => {
//         console.log("Antwort erhalten:", data);

//         if (data.includes("erfolgreich")) {
//           showStatus("Ihre Nachricht wurde erfolgreich gesendet.", "success");
//           form.reset();
//         } else {
//           let errorMsg = data;
//           const parser = new DOMParser();
//           const htmlDoc = parser.parseFromString(data, "text/html");
//           const pElement = htmlDoc.querySelector("p");
//           if (pElement) {
//             errorMsg = pElement.textContent;
//           }
//           showStatus(errorMsg || "Ein Fehler ist aufgetreten.", "error");
//         }

//         if (submitBtn) submitBtn.disabled = false;
//       })
//       .catch((error) => {
//         console.error("Fehler beim Senden:", error);
//         showStatus("Beim Senden ist ein Fehler aufgetreten.", "error");
//         if (submitBtn) submitBtn.disabled = false;
//       });
//   });
// }

// // Funktion zum Anzeigen von Status-Nachrichten
// function showStatus(message, type) {
//   const statusElement = document.getElementById("formStatus");
//   if (!statusElement) return;

//   statusElement.textContent = message;
//   statusElement.style.display = "block";

//   // Styling je nach Typ
//   if (type === "success") {
//     statusElement.style.backgroundColor = "#e8f5e9";
//     statusElement.style.color = "#2e7d32";
//     statusElement.style.borderLeft = "4px solid #4CAF50";
//   } else if (type === "error") {
//     statusElement.style.backgroundColor = "#ffebee";
//     statusElement.style.color = "#c62828";
//     statusElement.style.borderLeft = "4px solid #f44336";
//   } else {
//     // info
//     statusElement.style.backgroundColor = "#e3f2fd";
//     statusElement.style.color = "#1565c0";
//     statusElement.style.borderLeft = "4px solid #2196F3";
//   }

//   // Bei Erfolg das Element nach 5 Sekunden ausblenden
//   if (type === "success") {
//     setTimeout(() => {
//       statusElement.style.opacity = "0";
//       statusElement.style.transition = "opacity 1s ease";
//       setTimeout(() => {
//         statusElement.style.display = "none";
//         statusElement.style.opacity = "1";
//       }, 1000);
//     }, 5000);
//   }
// }

// // Formular einrichten, wenn die Seite geladen ist
// document.addEventListener("DOMContentLoaded", setupContactForm);

// // Sicherheitshalber auch window.onload verwenden (für den Fall, dass DOMContentLoaded nicht ausgelöst wird)
// window.onload = function () {
//   if (!document.getElementById("formStatus")) {
//     console.log("Initialisiere das Formular über window.onload...");
//     setupContactForm();
//   }
// };

// // Sofortige Ausführung für den Fall, dass das Dokument bereits geladen ist
// if (
//   document.readyState === "complete" ||
//   document.readyState === "interactive"
// ) {
//   setTimeout(setupContactForm, 1);
// }
