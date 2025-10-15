document.addEventListener("DOMContentLoaded", () => {
  // --- Inisialisasi Masonry ---
  const grids = document.querySelectorAll(".portfolio-grid");
  let masonryInstances = [];

  grids.forEach((grid) => {
    const msnry = new Masonry(grid, {
      itemSelector: ".portfolio-card",
      columnWidth: ".grid-sizer",
      gutter: 20,
      percentPosition: true,
    });
    masonryInstances.push(msnry);
  });

  // --- Fungsionalitas Kartu ---
  const cards = document.querySelectorAll(".portfolio-card");
  cards.forEach((card) => {
    const expandBtn = card.querySelector(".expand-btn");
    const link = card.dataset.link;

    expandBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      card.classList.toggle("expanded");

      // Setelah animasi, layout ulang Masonry
      setTimeout(() => {
        masonryInstances.forEach((msnry) => msnry.layout());
      }, 500); // Sesuaikan dengan durasi transisi CSS
    });

    card.addEventListener("click", (event) => {
      if (!event.target.closest(".expand-btn")) {
        if (link && link !== "#") {
          window.open(link, "_blank");
        }
      }
    });
  });

  // --- Fungsionalitas Navbar & Hamburger ---
  const hamburger = document.querySelector(".hamburger-menu");
  const navMenu = document.querySelector(".nav-menu");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  const navLinks = document.querySelectorAll(".nav-menu a");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      // Tutup menu mobile saat link diklik
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");

      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
