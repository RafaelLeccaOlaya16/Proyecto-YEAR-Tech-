(() => {
  const sections = [...document.querySelectorAll("main > section")];
  const slides = sections.slice(1); // excluye #hub
  let currentIndex = -1; // -1 = hub

  function renderView(index) {
    sections.forEach((sec) => sec.classList.remove("on"));

    if (index < 0) {
      currentIndex = -1;
      sections[0].classList.add("on");
      document.getElementById("num").textContent = "Menú";
      window.QullasuyuApp?.onViewChange?.("hub", null);
      return;
    }

    currentIndex = Math.max(0, Math.min(slides.length - 1, index));
    const activeSlide = slides[currentIndex];
    activeSlide.classList.add("on");
    document.getElementById("num").textContent = `${currentIndex + 1} / ${slides.length}`;

    const viewName = activeSlide.dataset.view;
    if (viewName === "sistema") {
      window.QullasuyuApp?.mountSimulator?.(document.getElementById("simulator-root"));
    }
    if (viewName === "como-funciona") {
      window.QullasuyuApp?.mountEsp32?.(document.getElementById("esp32-root"));
    }
    window.QullasuyuApp?.onViewChange?.(viewName, activeSlide);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open]");
    if (btn) renderView(Number(btn.dataset.open));
  });

  document.getElementById("home").onclick = () => renderView(-1);
  document.getElementById("prev").onclick = () => renderView(currentIndex <= 0 ? -1 : currentIndex - 1);
  document.getElementById("next").onclick = () => renderView(currentIndex < 0 ? 0 : currentIndex + 1);
  document.getElementById("full").onclick = () => {
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen?.().catch(() => {});
  };

  addEventListener("keydown", (e) => {
    if (/INPUT|SELECT/.test(e.target.tagName)) return;
    if (e.key === "Escape") renderView(-1);
    if (["ArrowRight", "PageDown"].includes(e.key)) renderView(currentIndex < 0 ? 0 : currentIndex + 1);
    if (["ArrowLeft", "PageUp"].includes(e.key)) renderView(currentIndex <= 0 ? -1 : currentIndex - 1);
  });

  window.QullasuyuApp?.initViews?.(slides);
  renderView(-1);
})();
