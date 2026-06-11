// Smooth hero slideshow. Keep one image visible at all times to avoid gray flashes.
const heroImages = document.querySelectorAll(".hero__image");
let heroImageIndex = 0;

if (heroImages.length > 0) {
  heroImages[0].classList.add("is-active");

  window.setInterval(() => {
    heroImages[heroImageIndex].classList.remove("is-active");
    heroImageIndex = (heroImageIndex + 1) % heroImages.length;
    heroImages[heroImageIndex].classList.add("is-active");
  }, 5200);
}

// Section reveal animation
const revealTargets = document.querySelectorAll(
  ".hero__body, .section__inner, .work-card, .voice-card, .reason-card, .check-grid article, .flow-list article, .faq-list details",
);

if ("IntersectionObserver" in window) {
  revealTargets.forEach((target) => target.classList.add("reveal-ready"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 },
  );

  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

// Keep FAQ interaction calm and predictable on mobile.
document.querySelectorAll(".faq-list details").forEach((detail) => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;

    document.querySelectorAll(".faq-list details").forEach((other) => {
      if (other !== detail) other.open = false;
    });
  });
});
