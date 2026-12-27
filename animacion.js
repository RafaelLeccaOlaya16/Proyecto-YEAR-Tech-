const CONTENIDO_NODOS = {
  qullasuyu: {
    titulo: "Qullasuyu",
    bullets: [
      "Monitoreo y simulación para el cultivo de yuca en la Amazonía",
      "11 regiones evaluadas (Inundable y De altura)"
    ]
  },
  problema: {
    titulo: "Problema",
    bullets: [
      "Suelos ácidos en zonas de altura (pH ~3.9–6.0)",
      "Falta de alertas rápidas ante cambios de humedad y temperatura"
    ]
  },
  solucion: {
    titulo: "Solución",
    bullets: [
      "Tablero visual en mapa mental + simulador por región",
      "Comparación directa frente a rangos óptimos de yuca"
    ]
  },
  sistema: {
    titulo: "Sistema",
    bullets: [
      "Menú de ciudades, barras de variables y alertas",
      "Usa el botón inferior para abrir el simulador"
    ]
  },
  "como-funciona": {
    titulo: "Cómo funciona",
    bullets: [
      "Nodos sensores + ESP32 capturan pH, humedad y temperatura",
      "Evaluación de rangos y vista de alerta para el agricultor"
    ]
  },
  futuro: {
    titulo: "Futuro",
    bullets: [
      "Integración con lecturas reales en campo y bitácora",
      "Recomendaciones de manejo por campaña agrícola"
    ]
  },
  equipo: {
    titulo: "Equipo",
    bullets: [
      "Mapa (Persona 1) · Simulador (Persona 2) · Contenido/ESP32 (Persona 3)"
    ]
  }
};

window.QullasuyuApp = Object.assign(window.QullasuyuApp || {}, {
  initNodes(nodes) {
    nodes.forEach((node) => {
      const key = node.dataset.scene;
      const data = CONTENIDO_NODOS[key];
      if (!data) return;

      const header = node.querySelector(".node-header");
      const body = node.querySelector(".node-body");

      if (header) {
        header.innerHTML = `<h2>${data.titulo}</h2>`;
      }
      if (body) {
        const items = data.bullets.map((b) => `<li>${b}</li>`).join("");
        body.innerHTML = `<ul class="slide-list">${items}</ul>`;
      }
    });
  },
  onSceneEnter(sceneId, nodeEl) {},
  onSceneExit(sceneId) {}
});
