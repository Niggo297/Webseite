const lang = document.documentElement.lang; // "de" oder "en"
const privacyEl = document.getElementById("privacy-link");

if (lang === "de") {
  privacyEl.innerHTML = '<a href="datenschutz.html">Datenschutzerklärung</a>';
} else {
  privacyEl.innerHTML = '<a href="privacy.html">Privacy Policy</a>';
}