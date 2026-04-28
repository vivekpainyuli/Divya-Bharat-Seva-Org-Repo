const galleries = Array.from(document.querySelectorAll<HTMLElement>("[data-gallery]"));

galleries.forEach((gallery) => {
  const buttons = Array.from(gallery.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]"));
  const items = Array.from(gallery.querySelectorAll<HTMLElement>("[data-gallery-item]"));

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.galleryFilter || "all";

      buttons.forEach((item) => {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });

      items.forEach((item) => {
        const category = item.dataset.galleryCategory || "";
        const shouldShow = filter === "all" || category === filter;
        item.hidden = !shouldShow;
      });
    });
  });
});
