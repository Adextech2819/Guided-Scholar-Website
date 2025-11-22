document.addEventListener("DOMContentLoaded", () => {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  const fadeElements = document.querySelectorAll(".fade-in");
  fadeElements.forEach((el) => observer.observe(el));

  // Optional: Add a subtle parallax effect to the hero background
  const hero = document.querySelector(".hero");
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    if (hero) {
      hero.style.backgroundPositionY = -(scrolled * 0.5) + "px";
    }
  });
});
