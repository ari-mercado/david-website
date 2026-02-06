// src/scripts/reveal.js
console.log("[reveal] loaded");
// SSR guard
if (typeof window !== "undefined") {
  const REVEAL_SELECTOR = "[data-reveal]";

  function initReveals() {
    const els = document.querySelectorAll(`${REVEAL_SELECTOR}:not(.is-visible)`);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target); // run once per element
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  // View Transitions-safe: runs on first load + every client navigation
  document.addEventListener("astro:page-load", initReveals);
  initReveals();
}
