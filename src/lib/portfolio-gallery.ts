import { portfolioCopy } from "../i18n/portfolio";
import type { GalleryData } from "./portfolio-catalog";
import {
  layoutPortfolio,
  photoRatio,
  photoSources,
  photoUrl,
  portfolioPhotoSizes,
} from "./portfolio-layout";
import { portfolioSettings } from "./portfolio-settings";

class PortfolioGallery extends HTMLElement {
  #cleanup?: () => void;

  connectedCallback() {
    const grid = this.querySelector<HTMLElement>("[data-grid]");
    const filters = this.querySelector<HTMLElement>("[data-filters]");
    const template = this.querySelector<HTMLTemplateElement>(
      "[data-tile-template]",
    );
    const more = this.querySelector<HTMLButtonElement>("[data-more]");
    const status = this.querySelector<HTMLElement>("[data-status]");
    if (
      !grid ||
      !filters ||
      !template ||
      !more ||
      !status ||
      !this.dataset.catalog
    )
      return;

    const catalog: GalleryData = JSON.parse(this.dataset.catalog);
    const locale = this.lang === "es" ? "es" : "en";
    const copy = portfolioCopy[locale];
    const displayNumbers = new Map(
      catalog.all.map((photo, index) => [photo, index + 1]),
    );
    const buttons = [
      ...filters.querySelectorAll<HTMLButtonElement>("[data-category]"),
    ];
    const abort = new AbortController();
    const { signal } = abort;
    const batch = portfolioSettings.batchSize;
    let selected = "";
    let count = batch;
    let active: number[] = [];
    let opening = false;
    let lightbox:
      | ReturnType<typeof import("./portfolio-lightbox").openPortfolioLightbox>
      | undefined;

    function label(index: number) {
      return (
        catalog.photos[index].alt ||
        copy.photo.replace("{number}", String(displayNumbers.get(index)))
      );
    }

    const layout = () => {
      const width = grid.getBoundingClientRect().width;
      if (!width) return;
      const gap = Number.parseFloat(getComputedStyle(grid).columnGap);
      const tiles = [
        ...grid.querySelectorAll<HTMLAnchorElement>("[data-photo]"),
      ];
      const sizes = layoutPortfolio(
        tiles.map((tile) => catalog.photos[Number(tile.dataset.photo)]),
        width,
        gap,
      );

      for (const [position, tile] of tiles.entries()) {
        const size = sizes[position];
        tile.style.setProperty(
          "--tile-width",
          `${Math.max(0, size.width - 0.02)}px`,
        );
        tile.style.setProperty("--tile-height", `${size.height}px`);
      }
    };

    const render = (reset: boolean) => {
      if (reset) {
        const first = [...grid.children].map((node) =>
          Number((node as HTMLElement).dataset.photo),
        );
        if (
          first.length !== Math.min(count, active.length) ||
          first.some((index, position) => index !== active[position])
        ) {
          grid.textContent = "";
        }
      }

      const start = grid.childElementCount;
      const additions = document.createDocumentFragment();
      for (const index of active.slice(start, count)) {
        const photo = catalog.photos[index];
        const tile = template.content.children[0].cloneNode(
          true,
        ) as HTMLAnchorElement;
        const image = tile.querySelector("img");
        if (!image) continue;
        tile.dataset.photo = String(index);
        tile.href = photo.originalUrl;
        tile.setAttribute("aria-label", `${copy.open}: ${label(index)}`);
        tile.style.setProperty("--tile-ratio", String(photoRatio(photo)));
        image.alt = label(index);
        image.width = photo.width;
        image.height = photo.height;
        image.sizes = portfolioPhotoSizes;
        image.srcset = photoSources(photo);
        image.src = photoUrl(photo, 520);
        additions.append(tile);
      }
      grid.append(additions);
      layout();
      status.textContent = copy.progress
        .replace("{shown}", String(grid.childElementCount))
        .replace("{total}", String(active.length));
      more.hidden = grid.childElementCount >= active.length;
    };

    const choose = (category: string | null) => {
      const item = catalog.categories.find(({ id }) => id === category);
      const id = item?.id ?? "all";
      if (id === selected) return;
      selected = id;
      active = item?.photos ?? catalog.all;
      count = batch;
      for (const button of buttons)
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.category === id),
        );
      render(true);
    };

    const selectFromLocation = () =>
      choose(new URL(location.href).searchParams.get("category"));
    selectFromLocation();
    delete this.dataset.pendingFilter;
    layout();
    filters.inert = false;

    const changeCategory = (id: string) => {
      const url = new URL(location.href);
      if (id === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", id);
      if (url.href !== location.href) history.pushState(history.state, "", url);
      choose(id);
    };

    for (const button of buttons) {
      button.addEventListener(
        "click",
        () => changeCategory(button.dataset.category ?? "all"),
        { signal },
      );
    }

    more.addEventListener(
      "click",
      () => {
        const firstNew = grid.childElementCount;
        count += batch;
        render(false);
        (grid.children[firstNew] as HTMLElement | undefined)?.focus({
          preventScroll: true,
        });
      },
      { signal },
    );

    grid.addEventListener(
      "click",
      async (event) => {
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
        if (!tile) return;
        const index = active.indexOf(Number(tile.dataset.photo));
        if (index < 0) return;
        event.preventDefault();
        if (opening || lightbox) return;
        opening = true;
        const slides = active.map((photo) => ({
          ...catalog.photos[photo],
          alt: label(photo),
        }));
        try {
          const { openPortfolioLightbox } = await import(
            "./portfolio-lightbox"
          );
          if (!signal.aborted)
            lightbox = openPortfolioLightbox(slides, index, locale, () => {
              lightbox = undefined;
              if (tile.isConnected) tile.focus({ preventScroll: true });
            });
        } catch {
          if (!signal.aborted) window.location.assign(tile.href);
        } finally {
          opening = false;
        }
      },
      { signal },
    );

    window.addEventListener("popstate", selectFromLocation, { signal });
    const resize = new ResizeObserver(layout);
    resize.observe(grid, { box: "content-box" });
    this.#cleanup = () => {
      abort.abort();
      resize.disconnect();
      lightbox?.destroy();
    };
  }

  disconnectedCallback() {
    this.#cleanup?.();
  }
}

if (!customElements.get("portfolio-gallery")) {
  customElements.define("portfolio-gallery", PortfolioGallery);
}
