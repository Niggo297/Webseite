// // Callback-Funktion für Intersection Observer
// const callback = (entries, observer) => {
//   entries.forEach((entry) => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add("fade-in-visible");
//       observer.unobserve(entry.target); // Stoppt Beobachtung nach dem ersten Trigger
//     }
//   });
// };

// // Intersection Observer erzeugen
// const observer = new IntersectionObserver(callback, {
//   root: null, // Beobachtet den Viewport
//   threshold: 0.1, // Startet, wenn 10% sichtbar sind
// });

// // Alle Elemente mit der Klasse .fade-in auswählen
// document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
