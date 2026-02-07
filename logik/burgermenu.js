const mobileMenuIcon = document.querySelector(".mobile-menu-icon");
const mobileMenu = document.querySelector(".mobile-menu");

mobileMenuIcon.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});
mobileMenu.querySelectorAll("a, button").forEach(item => {
  item.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});