/* ================================
   Modal für Bildergalerie
================================ */
const modal = document.getElementById("imageModal");
const closeBtn = modal.querySelector(".close");
const modalWrapper = modal.querySelector(".swiper-wrapper");
let modalSwiper;

// Klick auf ein Bild innerhalb einer Galerie
document.querySelectorAll(".project-gallery").forEach((gallery) => {
  const images = gallery.querySelectorAll("img");
  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      // Modal anzeigen
      modal.classList.add("show");

      // Nur Bilder dieser Galerie ins Modal einfügen
      modalWrapper.innerHTML = "";
      images.forEach((i) => {
        const slide = document.createElement("div");
        slide.classList.add("swiper-slide");
        slide.innerHTML = `<img src="${i.src}" alt="${i.alt}">`;
        modalWrapper.appendChild(slide);
      });

      // Swiper initialisieren
      if (modalSwiper) modalSwiper.destroy();
      modalSwiper = new Swiper(".modal-swiper", {
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        initialSlide: index,
        autoHeight: true,
      });
    });
  });
});

// Modal schließen
const closeModal = () => modal.classList.remove("show");

closeBtn.onclick = closeModal;
modal.onclick = (e) => {
  if (e.target === modal) closeModal();
};
