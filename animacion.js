const PROTECTED_SCENES = new Set(["sistema", "como-funciona"]);

const CONTENIDO_NODOS = {
  qullasuyu: {
    titulo: "Qullasuyu",
    texto: "Monitoreo y simulación para el cultivo de yuca en la Amazonía."
  },
  problema: {
    titulo: "Problema",
    texto: "Exceso o falta de agua, calor extremo y acidez sin alertas oportunas."
  },
  solucion: {
    titulo: "Solución",
    texto: "Medir, comparar frente a rangos de yuca y avisar en palabras simples."
  },
  futuro: {
    titulo: "Futuro",
    texto: "LoRa, energía solar, historial en campo y alertas SMS."
  },
  equipo: {
    titulo: "Equipo YEAR Tech",
    texto: "UNAC · Ingeniería de Sistemas y Química."
  }
};

window.QullasuyuApp = Object.assign(window.QullasuyuApp || {}, {
  initNodes(nodes) {
    nodes.forEach((node) => {
      const scene = node.dataset.scene;
      if (PROTECTED_SCENES.has(scene)) return;

      const data = CONTENIDO_NODOS[scene];
      if (!data) return;

      const header = node.querySelector(".node-header");
      const body = node.querySelector(".node-body");

      if (header && !header.textContent.trim()) {
        header.innerHTML = `<h3>${data.titulo}</h3>`;
      }
      if (body && !body.textContent.trim()) {
        body.innerHTML = `<p style="margin:0;color:#d8ead9;font-size:0.9rem;">${data.texto}</p>`;
      }
    });
  },
  onSceneEnter(sceneId, nodeEl) {
    if (nodeEl) nodeEl.dataset.visited = "true";
  },
  onSceneExit(sceneId) {}
});
