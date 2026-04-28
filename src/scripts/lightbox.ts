const lightbox = document.querySelector<HTMLElement>("[data-lightbox-root]");
const lightboxPanel = document.querySelector<HTMLElement>("[data-lightbox-panel]");
const closeButton = document.querySelector<HTMLButtonElement>("[data-lightbox-close]");
let previousFocus: HTMLElement | null = null;

function closeLightbox() {
  if (!lightbox || !lightboxPanel) {
    return;
  }

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxPanel.innerHTML = "";
  document.body.style.overflow = "";
  previousFocus?.focus();
}

function openLightbox(trigger: HTMLElement) {
  if (!lightbox || !lightboxPanel) {
    return;
  }

  const src = trigger.dataset.lightboxSrc;
  const type = trigger.dataset.lightboxType || "image";
  const alt = trigger.dataset.lightboxAlt || "";
  const title = trigger.dataset.lightboxTitle || alt;

  if (!src) {
    return;
  }

  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  lightboxPanel.innerHTML =
    type === "video"
      ? `<video class="lightbox__media" src="${src}" controls autoplay playsinline aria-label="${title}"></video>`
      : `<img class="lightbox__media" src="${src}" alt="${alt}" />`;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeButton?.focus();
}

document.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const trigger = target.closest<HTMLElement>("[data-lightbox-src]");

  if (trigger) {
    event.preventDefault();
    openLightbox(trigger);
    return;
  }

  if (target.matches("[data-lightbox-root]") || target.closest("[data-lightbox-close]")) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});
