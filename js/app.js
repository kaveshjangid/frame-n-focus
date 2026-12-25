// Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

// Lightbox
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbTitle = document.getElementById("lb-title");
const lbMeta = document.getElementById("lb-meta");
const lbClose = document.getElementById("lb-close");
const lbPrev = document.getElementById("lb-prev");
const lbNext = document.getElementById("lb-next");

let activeCards = [];
let activeIndex = 0;

function bindGallery(selector) {
  const cards = Array.from(document.querySelectorAll(`${selector} .work-card`));
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      if (!img.getAttribute("src")) return;
      activeCards = cards.filter((c) => c.querySelector("img").getAttribute("src"));
      activeIndex = activeCards.indexOf(card);
      updateLightbox();
      lightbox.classList.add("active");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });
}

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function updateLightbox() {
  const card = activeCards[activeIndex];
  if (!card) return;
  const img = card.querySelector("img");
  lbImg.src = img.getAttribute("src");
  lbImg.alt = img.alt;
  lbTitle.textContent = card.querySelector(".title").textContent;
  lbMeta.textContent = card.querySelector(".meta").textContent;

  const showNav = activeCards.length > 1;
  lbPrev.style.display = showNav ? "flex" : "none";
  lbNext.style.display = showNav ? "flex" : "none";
}

function step(dir) {
  if (activeCards.length <= 1) return;
  activeIndex = (activeIndex + dir + activeCards.length) % activeCards.length;
  updateLightbox();
}

lbClose.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => step(-1));
lbNext.addEventListener("click", () => step(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

bindGallery("#nature-grid");
bindGallery("#sketches-grid");

// Subtle Scroll-Reveal Animations
const revealTargets = document.querySelectorAll(
  ".section-head, .work-card, .video-shell, .artist-left, .artist-right"
);

revealTargets.forEach((el, i) => {
  el.classList.add("reveal");
  if (el.classList.contains("work-card")) {
    el.style.transitionDelay = `${(i % 4) * 60}ms`;
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealTargets.forEach((el) => observer.observe(el));