import { portfolioCopy } from "../i18n/portfolio";
import {
  categoryFromLocation,
  fetchPortfolioBatch,
  getPortfolioBatchSize,
  updatePortfolioLocation,
} from "./portfolio-api";

const section = document.querySelector<HTMLElement>("[data-portfolio]");
if (section) {
  const locale = document.documentElement.lang === "es" ? "es" : "en";
  const copy = portfolioCopy[locale];
  const status = section.querySelector<HTMLElement>("[data-status]");
  const message = section.querySelector<HTMLElement>("[data-message]");
  const retry = section.querySelector<HTMLButtonElement>("[data-retry]");
  const skeleton = section.querySelector<HTMLElement>("[data-skeleton]");
  let loading = false;
  let initialized = false;
  let observer: IntersectionObserver | undefined;

  const initialize = async () => {
    if (loading || initialized || !status || !message || !retry || !skeleton)
      return;
    loading = true;
    skeleton.hidden = false;
    message.hidden = true;
    retry.disabled = true;
    status.textContent = copy.loading;
    try {
      const size = getPortfolioBatchSize();
      const loadSelection = async () => {
        let requested = categoryFromLocation();
        while (true) {
          const result = await fetchPortfolioBatch(requested, size);
          const batch = result ?? (await fetchPortfolioBatch("all", size));
          if (categoryFromLocation() === requested) {
            if (!result && batch) updatePortfolioLocation("all", "replace");
            return { selected: result ? requested : "all", batch };
          }
          requested = categoryFromLocation();
        }
      };
      const [gallery, { selected, batch }] = await Promise.all([
        import("./portfolio-gallery"),
        loadSelection(),
      ]);
      if (!batch) throw new Error("Missing default gallery");
      const moveFocus = document.activeElement === retry;
      gallery.initializePortfolio(section, locale, size, selected, batch);
      initialized = true;
      observer?.disconnect();
      skeleton.hidden = true;
      retry.hidden = true;
      if (moveFocus)
        section.querySelector<HTMLButtonElement>("[data-category]")?.focus();
    } catch {
      skeleton.hidden = true;
      message.textContent = copy.unavailable;
      message.hidden = false;
      status.textContent = copy.unavailable;
      retry.hidden = false;
    } finally {
      loading = false;
      retry.disabled = false;
    }
  };

  retry?.addEventListener("click", () => {
    if (!initialized) void initialize();
  });

  if (typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) void initialize();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(section);
  } else {
    void initialize();
  }

  // Old bookmarks can contain the category query without the section fragment.
  if (categoryFromLocation() !== "all" && !location.hash) {
    updatePortfolioLocation(categoryFromLocation(), "replace");
    section.scrollIntoView();
  }

  document.addEventListener("click", (event) => {
    if (
      !(event.target instanceof Element) ||
      event.button ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      event.defaultPrevented
    )
      return;
    const link = event.target.closest<HTMLAnchorElement>(
      "[data-projects-link]",
    );
    if (
      !link ||
      link.pathname.replace(/\/$/, "") !== location.pathname.replace(/\/$/, "")
    )
      return;
    event.preventDefault();
    updatePortfolioLocation(categoryFromLocation(), "push");
    section.focus({ preventScroll: true });
    section.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  });
}
