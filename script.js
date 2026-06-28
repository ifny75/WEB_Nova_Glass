const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".feature-card, .project-card, .price-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(22px)";
  card.style.transition = "opacity .6s ease, transform .6s ease";
  observer.observe(card);
});

const style = document.createElement("style");
style.textContent = `
  .feature-card.visible,
  .project-card.visible,
  .price-card.visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);
