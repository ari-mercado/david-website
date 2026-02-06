function isInViewport(el) {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight;
}

function initReveals() {
  const els = document.querySelectorAll("[data-reveal]:not(.is-visible)");
  if (!els.length) return;

  // ✅ reveal anything already visible immediately
  els.forEach((el) => {
    if (isInViewport(el)) el.classList.add("is-visible");
  });

  const observer = new IntersectionObserver((entries, obs) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    }
  }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });

  els.forEach((el) => {
    if (!el.classList.contains("is-visible")) observer.observe(el);
  });
}

document.addEventListener("astro:page-load", initReveals);
initReveals();
