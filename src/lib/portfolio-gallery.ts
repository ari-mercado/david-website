import type { Locale } from "../i18n/config";
import { portfolioCopy } from "../i18n/portfolio";
import {
  categoryFromLocation,
  fetchPortfolioBatch,
  updatePortfolioLocation,
} from "./portfolio-api";
import type { PortfolioBatch, PortfolioCategory } from "./portfolio-catalog";
import {
  layoutPortfolio,
  photoRatio,
  photoSources,
  photoUrl,
} from "./portfolio-layout";

const galleryWidths = [320, 480, 640, 800, 960];
const motion = "(prefers-reduced-motion: reduce)";

export function initializePortfolio(
  section: HTMLElement,
  locale: Locale,
  size: 6 | 12,
  initialCategory: string,
  initialBatch: PortfolioBatch,
) {
  const grid = section.querySelector<HTMLElement>("[data-grid]");
  const filters = section.querySelector<HTMLElement>("[data-filters]");
  const tileTemplate = section.querySelector<HTMLTemplateElement>(
    "[data-tile-template]",
  );
  const categoryTemplate = section.querySelector<HTMLTemplateElement>(
    "[data-category-template]",
  );
  const more = section.querySelector<HTMLButtonElement>("[data-more]");
  const less = section.querySelector<HTMLButtonElement>("[data-less]");
  const retry = section.querySelector<HTMLButtonElement>("[data-retry]");
  const status = section.querySelector<HTMLElement>("[data-status]");
  const message = section.querySelector<HTMLElement>("[data-message]");
  if (
    !grid ||
    !filters ||
    !tileTemplate ||
    !categoryTemplate ||
    !more ||
    !less ||
    !retry ||
    !status ||
    !message
  )
    throw new Error("Missing portfolio controls");

  const copy = portfolioCopy[locale];
  let categories = initialBatch.categories ?? [];
  let selected = initialCategory;
  let photos = initialBatch.photos;
  let total = initialBatch.total;
  let nextPage = 1;
  let request = 0;
  let busy = false;
  let retryAction: (() => void) | undefined;
  let opening = false;
  let lightbox:
    | ReturnType<typeof import("./portfolio-lightbox").openPortfolioLightbox>
    | undefined;
  let transition: ViewTransition | undefined;
  let measuredWidth = 0;

  const setMessage = (text: string, retryWork?: () => void) => {
    message.textContent = text;
    message.hidden = !text;
    retryAction = retryWork;
    retry.hidden = !retryWork;
  };

  const setBusy = (loading: boolean) => {
    busy = loading;
    more.disabled = loading;
    less.disabled = loading;
    retry.disabled = loading;
    grid.setAttribute("aria-busy", String(loading));
    if (loading) status.textContent = copy.loading;
  };

  const updateControls = () => {
    more.hidden = nextPage * size >= total;
    less.hidden = nextPage === 1;
    status.textContent = photos.length
      ? copy.progress
          .replace("{shown}", String(photos.length))
          .replace("{total}", String(Math.max(photos.length, total)))
      : copy.empty;
  };

  const renderFilters = (items: PortfolioCategory[]) => {
    const current = new Map(
      [...filters.querySelectorAll<HTMLButtonElement>("[data-category]")].map(
        (button) => [button.dataset.category, button],
      ),
    );
    for (const { id, labels } of items) {
      const button =
        current.get(id) ??
        (categoryTemplate.content.firstElementChild?.cloneNode(
          true,
        ) as HTMLButtonElement);
      button.dataset.category = id;
      button.textContent = labels[locale];
      if (!button.isConnected) filters.append(button);
      current.delete(id);
    }
    current.delete("all");
    for (const button of current.values()) button.remove();
    for (const button of filters.querySelectorAll<HTMLButtonElement>(
      "[data-category]",
    )) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.category === selected),
      );
    }
    filters.hidden = items.length === 0;
  };

  const layout = (animateAdditions = false) => {
    const width = grid.getBoundingClientRect().width;
    if (!width) return;
    measuredWidth = width;
    const gap = Number.parseFloat(getComputedStyle(grid).columnGap);
    const sizes = layoutPortfolio(photos, width, gap, window.innerWidth);
    const existing = new Map(
      [...grid.querySelectorAll<HTMLAnchorElement>("[data-photo]")].map(
        (tile) => [tile.dataset.photo, tile],
      ),
    );
    const tiles = photos.map((photo, position) => {
      const previous = existing.get(photo.id);
      const tile =
        previous ??
        (tileTemplate.content.firstElementChild?.cloneNode(
          true,
        ) as HTMLAnchorElement);
      const { width, height } = sizes[position];
      const image = tile.querySelector("img");
      if (!image) return tile;
      tile.style.setProperty("--tile-width", `${width - 0.02}px`);
      tile.style.setProperty("--tile-height", `${height}px`);
      image.sizes = `auto, ${Math.ceil(width)}px`;
      const alt =
        photo.alt || copy.photo.replace("{number}", String(position + 1));
      tile.setAttribute("aria-label", `${copy.open} · ${alt}`);
      image.alt = alt;
      if (!previous) {
        tile.dataset.photo = photo.id;
        tile.toggleAttribute(
          "data-crop",
          photoRatio(photo) === photo.width / photo.height,
        );
        tile.href = photoUrl(photo, 1920);
        image.width = photo.width;
        image.height = photo.height;
        image.srcset = photoSources(photo, galleryWidths);
        image.src = photoUrl(photo, 480);
        if (animateAdditions) tile.dataset.entering = "";
      }
      existing.delete(photo.id);
      return tile;
    });
    for (const tile of existing.values()) tile.remove();
    tiles.forEach((tile, index) => {
      if (tile !== grid.children[index])
        grid.insertBefore(tile, grid.children[index] ?? null);
    });
  };

  const markVisibleTiles = () => {
    for (const tile of grid.querySelectorAll<HTMLElement>("[data-photo]")) {
      const bounds = tile.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < window.innerHeight)
        tile.style.viewTransitionName = `photo-${CSS.escape(tile.dataset.photo ?? "")}`;
    }
  };

  const clearTransitionNames = () => {
    for (const tile of grid.querySelectorAll<HTMLElement>("[data-photo]"))
      tile.style.removeProperty("view-transition-name");
  };

  const updateWithTransition = async (update: () => void) => {
    if (
      !document.startViewTransition ||
      matchMedia(motion).matches ||
      section.getBoundingClientRect().top >= window.innerHeight ||
      section.getBoundingClientRect().bottom <= 0
    ) {
      update();
      return;
    }
    if (transition) {
      transition.skipTransition();
      await transition.finished.catch(() => undefined);
    }
    const root = document.documentElement;
    root.classList.add("portfolio-transition");
    markVisibleTiles();
    const current = document.startViewTransition(() => {
      clearTransitionNames();
      update();
      markVisibleTiles();
    });
    transition = current;
    void current.finished
      .catch(() => undefined)
      .finally(() => {
        if (transition === current) {
          clearTransitionNames();
          root.classList.remove("portfolio-transition");
          transition = undefined;
        }
      });
    await current.updateCallbackDone;
  };

  const select = async (category: string, mode: "push" | "history") => {
    const token = ++request;
    if (category === selected) {
      setBusy(false);
      setMessage(photos.length ? "" : copy.empty);
      updateControls();
      if (mode === "push") updatePortfolioLocation(selected, "push");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      let id = category;
      let result = await fetchPortfolioBatch(id, size);
      if (token !== request) return;
      if (!result) {
        id = "all";
        result = await fetchPortfolioBatch(id, size);
      }
      if (token !== request) return;
      if (!result) throw new Error("Missing default gallery");
      const batch = result;
      await updateWithTransition(() => {
        if (token !== request) return;
        selected = id;
        photos = batch.photos;
        total = batch.total;
        nextPage = 1;
        categories = batch.categories ?? categories;
        renderFilters(categories);
        layout();
        setMessage(photos.length ? "" : copy.empty);
        updateControls();
        if (mode === "push" || category !== id)
          updatePortfolioLocation(id, mode === "push" ? "push" : "replace");
      });
    } catch {
      if (token !== request) return;
      setMessage(copy.unavailable, () => void select(category, mode));
      status.textContent = copy.unavailable;
    } finally {
      if (token === request) setBusy(false);
    }
  };

  const loadMore = async () => {
    if (busy || more.hidden) return;
    const token = ++request;
    setBusy(true);
    setMessage("");
    try {
      const batch = await fetchPortfolioBatch(selected, size, nextPage);
      if (token !== request) return;
      if (!batch) throw new Error("Category unavailable");
      const ids = new Set(photos.map(({ id }) => id));
      const firstNew = photos.length;
      photos = photos.concat(batch.photos.filter(({ id }) => !ids.has(id)));
      total = batch.total;
      nextPage += 1;
      layout(true);
      updateControls();
      if (document.activeElement === more || document.activeElement === retry)
        (grid.children[firstNew] as HTMLElement | undefined)?.focus({
          preventScroll: true,
        });
    } catch {
      if (token !== request) return;
      setMessage(copy.unavailable, () => void loadMore());
      status.textContent = copy.unavailable;
    } finally {
      if (token === request) setBusy(false);
    }
  };

  filters.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const category =
      event.target.closest<HTMLButtonElement>("[data-category]")?.dataset
        .category;
    if (category) void select(category, "push");
  });
  more.addEventListener("click", () => void loadMore());
  retry.addEventListener("click", () => retryAction?.());
  less.addEventListener("click", () => {
    if (busy) return;
    photos = photos.slice(0, size);
    nextPage = 1;
    setMessage("");
    layout();
    updateControls();
    more.focus({ preventScroll: true });
    more.scrollIntoView({ block: "nearest" });
  });

  grid.addEventListener("click", async (event) => {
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
    const tile = event.target.closest<HTMLAnchorElement>("[data-photo]");
    const index = photos.findIndex(({ id }) => id === tile?.dataset.photo);
    if (!tile || index < 0) return;
    event.preventDefault();
    if (opening || lightbox) return;
    opening = true;
    tile.setAttribute("aria-busy", "true");
    status.textContent = copy.opening;
    const slides = photos.map((photo, position) => ({
      ...photo,
      alt: photo.alt || copy.photo.replace("{number}", String(position + 1)),
    }));
    try {
      const { openPortfolioLightbox } = await import("./portfolio-lightbox");
      if (!tile.isConnected) return;
      lightbox = openPortfolioLightbox(slides, index, locale, () => {
        lightbox = undefined;
        if (tile.isConnected) tile.focus({ preventScroll: true });
      });
      updateControls();
    } catch {
      setMessage(copy.openError);
      status.textContent = copy.openError;
    } finally {
      tile.removeAttribute("aria-busy");
      opening = false;
    }
  });

  window.addEventListener("popstate", () => {
    if (categoryFromLocation() !== selected || busy)
      void select(categoryFromLocation(), "history");
  });
  renderFilters(categories);
  layout();
  setMessage(photos.length ? "" : copy.empty);
  updateControls();

  const resize = () => {
    if (grid.getBoundingClientRect().width !== measuredWidth) layout();
  };
  if (typeof ResizeObserver !== "undefined")
    new ResizeObserver(resize).observe(grid);
  else window.addEventListener("resize", resize);
}
