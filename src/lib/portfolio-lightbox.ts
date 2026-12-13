import PhotoSwipe from "photoswipe";
import photoSwipeStyles from "photoswipe/style.css?inline";
import type { Locale } from "../i18n/config";
import { portfolioCopy } from "../i18n/portfolio";
import lightboxStyles from "../styles/portfolio-lightbox.css?inline";
import type { Photo } from "./portfolio-catalog";
import { photoUrl } from "./portfolio-layout";

const maximumWidth = 1920;
const thumbnailWidth = 160;
const imagePadding = { top: 72, bottom: 87 };
const desktopImageInset = 58;
const controlAllowance = 128;
let stylesInstalled = false;
const arrowIcon = `<svg class="pswp__icn" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function openPortfolioLightbox(
  photos: Photo[],
  index: number,
  locale: Locale,
  closed: () => void,
) {
  // Astro includes ordinary CSS imports in the page head even for this dynamic
  // module. Keep both stylesheets inside the lightbox chunk until first open.
  if (!stylesInstalled) {
    const style = document.createElement("style");
    style.textContent = photoSwipeStyles + lightboxStyles;
    document.head.append(style);
    stylesInstalled = true;
  }

  const copy = portfolioCopy[locale];
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const slides = photos.map((photo) => {
    const width = Math.min(photo.width, maximumWidth);
    return {
      src: photoUrl(photo, width),
      width,
      height: Math.max(1, Math.round((photo.height * width) / photo.width)),
      alt: photo.alt,
    };
  });
  const modal = new PhotoSwipe({
    dataSource: slides,
    index,
    mainClass: "portfolio-lightbox",
    bgOpacity: 0.93,
    preload: [1, 1],
    loop: false,
    trapFocus: true,
    returnFocus: false,
    pinchToClose: false,
    closeOnVerticalDrag: false,
    imageClickAction: false,
    bgClickAction: "close",
    tapAction(_point, event) {
      if (
        event.target instanceof Element &&
        event.target.matches(".pswp__item, .pswp__zoom-wrap")
      ) {
        modal.close();
      }
    },
    showHideAnimationType: reducedMotion ? "none" : "fade",
    // PhotoSwipe binds keyboard input after opening. Keep the visible controls
    // usable from the first frame.
    showAnimationDuration: 0,
    hideAnimationDuration: 180,
    closeTitle: copy.close,
    arrowPrevTitle: copy.previous,
    arrowPrevSVG: arrowIcon,
    arrowNextTitle: copy.next,
    arrowNextSVG: arrowIcon,
    errorMsg: copy.loadError,
    paddingFn: ({ x }) => {
      const inset = x < 640 ? 8 : desktopImageInset;
      return { ...imagePadding, left: inset, right: inset };
    },
    zoom: false,
  });

  const keyboardFocus = new AbortController();
  let activeThumbnailStart = -1;
  let activeThumbnailEnd = -1;
  const focusClose = () =>
    modal.element
      ?.querySelector<HTMLButtonElement>(".pswp__button--close")
      ?.focus({ preventScroll: true });

  modal.on("bindEvents", focusClose);

  modal.on("resize", () => {
    const { x, y } = modal.viewportSize;
    const availableWidth = x - 2 * desktopImageInset;
    const availableHeight = y - imagePadding.top - imagePadding.bottom;
    // Use the whole carousel so the controls stay in place between photos.
    const widestFit = slides.reduce(
      (widest, { width, height }) =>
        Math.max(
          widest,
          Math.min(width, availableWidth, (availableHeight * width) / height),
        ),
      0,
    );
    modal.element?.style.setProperty(
      "--portfolio-lightbox-controls-width",
      `${Math.ceil(widestFit) + controlAllowance}px`,
    );
  });

  modal.on("uiRegister", () => {
    const toolbar = modal.ui;
    if (!toolbar) return;

    for (const [name, label, symbol, factor, order] of [
      ["zoom-out", copy.zoomOut, "−", 1 / 1.5, 5],
      ["zoom-in", copy.zoomIn, "+", 1.5, 6],
    ] as const) {
      toolbar.registerElement({
        name,
        order,
        isButton: true,
        html: symbol,
        ariaLabel: label,
        onClick() {
          const slide = modal.currSlide;
          if (!slide) return;
          const zoom = Math.min(
            slide.zoomLevels.max,
            Math.max(slide.zoomLevels.initial, slide.currZoomLevel * factor),
          );
          slide.zoomTo(zoom, undefined, reducedMotion ? 0 : 180);
        },
      });
    }

    if (document.fullscreenEnabled) {
      toolbar.registerElement({
        name: "portfolio-fullscreen",
        order: 7,
        isButton: true,
        html: "⛶",
        ariaLabel: copy.fullscreen,
        onClick() {
          const operation =
            document.fullscreenElement === modal.element
              ? document.exitFullscreen()
              : modal.element?.requestFullscreen();
          void operation?.catch(() => undefined);
        },
        onInit(button) {
          document.addEventListener(
            "fullscreenchange",
            () => {
              button.setAttribute(
                "aria-label",
                document.fullscreenElement === modal.element
                  ? copy.exitFullscreen
                  : copy.fullscreen,
              );
            },
            { signal: keyboardFocus.signal },
          );
        },
      });
    }

    toolbar.registerElement({
      name: "portfolio-thumbnails",
      appendTo: "root",
      onInit(strip) {
        strip.setAttribute("role", "group");
        strip.setAttribute("aria-label", copy.thumbnails);
        modal.on("change", () => {
          const current = modal.currIndex;
          const start = Math.max(0, Math.min(current - 3, photos.length - 7));
          const end = Math.min(start + 7, photos.length);
          const hadThumbnailFocus = strip.contains(document.activeElement);
          if (start !== activeThumbnailStart || end !== activeThumbnailEnd) {
            activeThumbnailStart = start;
            activeThumbnailEnd = end;
            strip.replaceChildren(
              ...photos.slice(start, end).map((photo, offset) => {
                const position = start + offset;
                const button = document.createElement("button");
                const image = document.createElement("img");
                button.type = "button";
                button.dataset.position = String(position);
                button.setAttribute(
                  "aria-label",
                  copy.thumbnail.replace("{number}", String(position + 1)),
                );
                button.addEventListener("click", () => modal.goTo(position));
                image.alt = "";
                image.loading = "lazy";
                image.decoding = "async";
                image.src = photoUrl(photo, thumbnailWidth);
                button.append(image);
                return button;
              }),
            );
          }

          for (const button of strip.querySelectorAll("button")) {
            const selected = Number(button.dataset.position) === current;
            button.setAttribute("aria-current", String(selected));
            if (selected && hadThumbnailFocus)
              button.focus({ preventScroll: true });
          }
        });
      },
    });
  });

  const scrollRoot = document.documentElement;
  const lock = "portfolio-lightbox-open";
  modal.on("afterInit", () => {
    const root = modal.element;
    if (!root) return;
    root.setAttribute("aria-label", copy.heading);
    const close = root.querySelector(".pswp__button--close");
    if (close) root.append(close);
    root
      .querySelector(".pswp__container")
      ?.setAttribute("aria-label", copy.heading);
    root
      .querySelector(".pswp__scroll-wrap")
      ?.removeAttribute("aria-roledescription");
    // PhotoSwipe traps focus inside its root. Cycle visible controls at its
    // edges as well so Tab always lands on a control.
    root.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Tab") return;
        const focusable = [
          ...root.querySelectorAll<HTMLButtonElement>("button:not([disabled])"),
        ].filter(
          (button) =>
            button.getClientRects().length &&
            getComputedStyle(button).visibility !== "hidden",
        );
        const first = focusable[0];
        const last = focusable.at(-1);
        if (
          event.shiftKey &&
          (document.activeElement === first || document.activeElement === root)
        ) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      },
      { signal: keyboardFocus.signal },
    );
  });

  modal.on("destroy", () => {
    keyboardFocus.abort();
    scrollRoot.classList.remove(lock);
    closed();
  });

  scrollRoot.classList.add(lock);
  if (!modal.init()) {
    scrollRoot.classList.remove(lock);
    throw new Error("PhotoSwipe could not open");
  }
  focusClose();
  return modal;
}
