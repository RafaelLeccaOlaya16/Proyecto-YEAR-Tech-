const REGIONES_YUCA = [
  { nombre: "Pucallpa", zona: "De altura", ph: 5.2, humedad: 62, temp: 28 },
  { nombre: "Iquitos", zona: "Inundable", ph: 4.8, humedad: 82, temp: 27 },
  { nombre: "Tarapoto", zona: "De altura", ph: 6.1, humedad: 42, temp: 32 },
  { nombre: "Puerto Maldonado", zona: "De altura", ph: 4.3, humedad: 48, temp: 34 },
  { nombre: "Yurimaguas", zona: "Inundable", ph: 4.6, humedad: 70, temp: 28 },
  { nombre: "Tingo María", zona: "De altura", ph: 5.4, humedad: 78, temp: 26 }
];

function evaluarRegion(r) {
  const alertas = [];
  if (r.humedad < 50) alertas.push("Falta agua: riega o cubre el suelo.");
  if (r.humedad > 75) alertas.push("Demasiada agua: revisa drenaje.");
  if (r.temp > 30) alertas.push("Mucho calor: protege el suelo con hojarasca.");
  if (r.temp < 20) alertas.push("Hace frío: vigila brotes jóvenes.");
  if (r.ph < 4.5) alertas.push("Suelo muy ácido: consulta calibración/cal.");
  if (r.ph > 7.0) alertas.push("pH alto: revisa manejo del suelo.");
  return alertas;
}

window.QullasuyuApp = Object.assign(window.QullasuyuApp || {}, {
  mountSimulator(rootEl) {
    if (!rootEl) return;

    rootEl.innerHTML = `
      <div class="sim-preview">
        <div class="sim-preview__top">
          <label for="sim-region-select" class="sim-pill"><strong>Región:</strong></label>
          <select id="sim-region-select">
            ${REGIONES_YUCA.map((r, i) => `<option value="${i}">${r.nombre} (${r.zona})</option>`).join("")}
          </select>
        </div>
        <div id="sim-region-detalle"></div>
      </div>
    `;

    const selectEl = rootEl.querySelector("#sim-region-select");
    const detalleEl = rootEl.querySelector("#sim-region-detalle");

    const renderDetalle = () => {
      const r = REGIONES_YUCA[Number(selectEl.value)] || REGIONES_YUCA[0];
      const alertas = evaluarRegion(r);
      const estadoClase = alertas.length ? "sim-badge--warn" : "sim-badge--ok";
      const estadoTexto = alertas.length ? `⚠ ${alertas.length} alerta(s)` : "✓ Óptimo";

      detalleEl.innerHTML = `
        <div class="sim-preview__top" style="margin-top:10px;">
          <span class="sim-pill"><strong>${r.nombre}</strong> · ${r.zona}</span>
          <span class="${estadoClase}">${estadoTexto}</span>
        </div>
        <div class="sim-preview__bars">
          <div><small>pH</small><b>${r.ph.toFixed(1)}</b></div>
          <div><small>Humedad</small><b>${r.humedad}%</b></div>
          <div><small>Temp.</small><b>${r.temp}°C</b></div>
        </div>
        <p style="margin:10px 0 0;color:#d8ead9;font-size:0.9rem;">
          ${alertas.length ? alertas.join(" ") : "Parámetros dentro del rango de referencia para yuca."}
        </p>
      `;
    };

    selectEl.addEventListener("change", renderDetalle);
    renderDetalle();
  },
  unmountSimulator(rootEl) {
    if (rootEl) rootEl.innerHTML = "";
  }
});
