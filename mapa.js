(() => {
  const CENTER_ID = "qullasuyu";

  const SCENES = {
    qullasuyu:       { x: 1220, y: 910,  w: 360, h: 180 },
    problema:        { x: 620,  y: 460,  w: 320, h: 170 },
    solucion:        { x: 1820, y: 460,  w: 320, h: 170 },
    sistema:         { x: 1960, y: 915,  w: 360, h: 250 },
    "como-funciona": { x: 1820, y: 1380, w: 360, h: 250 },
    futuro:          { x: 620,  y: 1380, w: 320, h: 170 },
    equipo:          { x: 480,  y: 915,  w: 320, h: 170 }
  };

  class SceneKernel {
    constructor({ viewport, canvas, svg, scenes, onInteractiveChange }) {
      this.viewport = viewport;
      this.canvas = canvas;
      this.svg = svg;
      this.scenes = scenes;
      this.onInteractiveChange = onInteractiveChange;
      this.current = null;
      this.scale = 1;
      this.pan = { x: 0, y: 0 };
      this.interactiveOpen = false;
    }

    drawEdges() {
      const center = this.scenes[CENTER_ID];
      const cx = center.x + center.w / 2;
      const cy = center.y + center.h / 2;

      this.svg.innerHTML = "";
      Object.entries(this.scenes).forEach(([id, s]) => {
        if (id === CENTER_ID) return;
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", cx);
        line.setAttribute("y1", cy);
        line.setAttribute("x2", s.x + s.w / 2);
        line.setAttribute("y2", s.y + s.h / 2);
        line.classList.add("edge-line");
        line.dataset.target = id;
        this.svg.appendChild(line);
      });
    }

    focusScene(id, scale = 1) {
      const scene = this.scenes[id];
      if (!scene) return;

      const prevApp = window.QullasuyuApp;
      if (this.current && prevApp?.onSceneExit) {
        prevApp.onSceneExit(this.current);
      }

      this.current = id;
      this.scale = scale;

      const vw = this.viewport.clientWidth;
      const vh = this.viewport.clientHeight;
      this.pan.x = vw / 2 - (scene.x + scene.w / 2) * scale;
      this.pan.y = vh / 2 - (scene.y + scene.h / 2) * scale;

      this.applyTransform();
      this.highlightNode(id);

      if (prevApp?.onSceneEnter) {
        prevApp.onSceneEnter(id, document.querySelector(`.node[data-scene="${id}"]`));
      }
    }

    setInteractive(open) {
      this.interactiveOpen = open;
      this.onInteractiveChange(open);
    }

    applyTransform() {
      this.canvas.style.transform =
        `translate(${this.pan.x}px, ${this.pan.y}px) scale(${this.scale})`;
    }

    highlightNode(id) {
      document.querySelectorAll(".node").forEach((el) => {
        el.classList.toggle("active", el.dataset.scene === id);
      });
      this.svg.querySelectorAll(".edge-line").forEach((line) => {
        line.classList.toggle("active", line.dataset.target === id);
      });
    }
  }

  const viewport = document.getElementById("viewport");
  const canvas = document.getElementById("canvas");
  const svg = document.getElementById("connections");
  const stage = document.getElementById("interactive-stage");
  const simRoot = document.getElementById("simulator-root");

  const kernel = new SceneKernel({
    viewport,
    canvas,
    svg,
    scenes: SCENES,
    onInteractiveChange(open) {
      stage.classList.toggle("open", open);
      stage.setAttribute("aria-hidden", String(!open));
      if (open && window.QullasuyuApp?.mountSimulator) {
        window.QullasuyuApp.mountSimulator(simRoot);
      } else if (!open && window.QullasuyuApp?.unmountSimulator) {
        window.QullasuyuApp.unmountSimulator(simRoot);
      }
    }
  });

  kernel.drawEdges();

  window.QullasuyuMap = {
    focusScene: (id, scale) => kernel.focusScene(id, scale),
    openSimulator: () => kernel.setInteractive(true),
    closeSimulator: () => kernel.setInteractive(false),
    getNodeSlot: (id) => document.querySelector(`.node[data-scene="${id}"]`)
  };

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-interactive]");
    if (openBtn) {
      e.stopPropagation();
      kernel.setInteractive(true);
      return;
    }

    const go = e.target.closest("[data-go]");
    if (go) {
      kernel.focusScene(go.dataset.go, go.dataset.go === "qullasuyu" ? 0.95 : 1.05);
      return;
    }

    const node = e.target.closest(".node");
    if (node && node.dataset.scene !== kernel.current) {
      kernel.focusScene(node.dataset.scene, node.dataset.scene === "qullasuyu" ? 0.95 : 1.05);
    }
  });

  document.getElementById("exit-interactive").addEventListener("click", () => {
    kernel.setInteractive(false);
  });

  let dragStart = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".node, button")) return;
    dragStart = { x: e.clientX - kernel.pan.x, y: e.clientY - kernel.pan.y };
    viewport.classList.add("dragging");
    canvas.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragStart) return;
    kernel.pan.x = e.clientX - dragStart.x;
    kernel.pan.y = e.clientY - dragStart.y;
    kernel.applyTransform();
  });

  window.addEventListener("pointerup", () => {
    if (!dragStart) return;
    dragStart = null;
    viewport.classList.remove("dragging");
    canvas.classList.remove("is-dragging");
  });

  if (window.QullasuyuApp?.initNodes) {
    window.QullasuyuApp.initNodes(document.querySelectorAll(".node"));
  }

  kernel.focusScene(CENTER_ID, 0.95);
})();
