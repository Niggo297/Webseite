document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const textarea = form.querySelector("textarea[name='message']");
  const privacyCheckbox = form.querySelector("input[name='privacy']");

  // Status-/Fehlermeldung erstellen
  let formStatus = document.getElementById("formStatus");
  if (!formStatus) {
    formStatus = document.createElement("div");
    formStatus.id = "formStatus";
    formStatus.style.color = "red";
    formStatus.style.marginTop = "8px";
    form.appendChild(formStatus);
  }

  // Zähler unter Textarea
  const charCount = document.createElement("div");
  charCount.id = "char-count";
  charCount.style.color = "#ccc";
  charCount.style.fontSize = "0.9rem";
  charCount.style.marginTop = "5px";
  charCount.textContent = "500 Zeichen verbleibend";
  textarea.parentNode.insertBefore(charCount, textarea.nextSibling);

  // Live-Zähler
  textarea.addEventListener("input", function () {
    const remaining = 500 - textarea.value.length;
    charCount.textContent = remaining + " Zeichen verbleibend";
    charCount.style.color = remaining < 0 ? "red" : "#ccc";
  });

  // Formular-Absendekontrolle
  form.addEventListener("submit", function (e) {
    let errors = [];

    if (textarea.value.length > 500) {
      errors.push("Die Nachricht darf maximal 500 Zeichen enthalten!");
    }

    if (!privacyCheckbox.checked) {
      errors.push("Sie müssen der Datenschutzerklärung zustimmen.");
    }

    if (errors.length > 0) {
      e.preventDefault();
      formStatus.innerHTML = errors.join("<br>");
    } else {
      formStatus.innerHTML = ""; // Status zurücksetzen
    }
  });
});
