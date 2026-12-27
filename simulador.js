(() => {
  const FACTORS = [
    {
      key: "airTemp",
      label: "Temperatura del aire",
      unit: "°C",
      min: 10,
      max: 45,
      step: 0.5,
      lowMsg: "Hace mucho frío en el aire: la yuca crece lento. Protege los almácigos del viento.",
      highMsg: "Hace demasiado calor: la planta se estresa. Riega temprano o da sombra ligera."
    },
    {
      key: "airHum",
      label: "Humedad del aire",
      unit: "%",
      min: 10,
      max: 100,
      step: 1,
      lowMsg: "Aire muy seco: las hojas pierden agua rápido. Revisa el riego y evita quemas.",
      highMsg: "Aire muy cargado: cuidado con hongos y pudrición en hojas. Revisa la ventilación."
    },
    {
      key: "soilTemp",
      label: "Temperatura de la tierra",
      unit: "°C",
      min: 10,
      max: 42,
      step: 0.5,
      lowMsg: "Tierra fría: la raíz tarda en prender. Siembra en horas de sol y evita encharcar.",
      highMsg: "Tierra muy caliente: se queman raíces finas. Pon mulch o paja seca sobre el surco."
    },
    {
      key: "soilHum",
      label: "Humedad de la tierra",
      unit: "%",
      min: 5,
      max: 100,
      step: 1,
      lowMsg: "Tierra seca: hay que regar ya para que no se frene la raíz.",
      highMsg: "Tierra muy mojada / encharcada: abre zanjas de drenaje para no podrir la yuca."
    },
    {
      key: "soilPh",
      label: "Acidez de la tierra (pH)",
      unit: "",
      min: 3,
      max: 9,
      step: 0.1,
      lowMsg: "Suelo muy ácido: cuesta absorber nutrientes. Consulta por cal agrícola según tu chacra.",
      highMsg: "Suelo muy alcalino: la yuca aprovecha mal el alimento. Revisa materia orgánica o compost."
    }
  ];

  const MAP_SHAPES = [
    // Selva Baja (verde claro)
    { key: "loreto",        fill: "#9be53c", d: "M175,18 L315,18 L402,78 L372,152 L245,152 L175,118 Z",        lx: 288, ly: 86,  label: "S1 Loreto" },
    { key: "ucayali",       fill: "#8ad834", d: "M245,152 L372,152 L396,248 L262,256 L224,205 Z",             lx: 312, ly: 206, label: "S2 Ucayali" },
    { key: "madre_de_dios", fill: "#79c92c", d: "M262,256 L396,248 L404,354 L288,364 L256,308 Z",             lx: 330, ly: 312, label: "S4 Madre de Dios" },

    // Selva Alta (verdes oscuros)
    { key: "amazonas",      fill: "#1b8a46", d: "M18,52 L175,18 L175,118 L24,118 Z",                           lx: 96,  ly: 72,  label: "S3 Amazonas" },
    { key: "san_martin",    fill: "#16763c", d: "M24,118 L175,118 L224,174 L126,184 L24,172 Z",                lx: 118, ly: 152, label: "S5 San Martín" },
    { key: "huanuco",       fill: "#146635", d: "M24,172 L126,184 L148,236 L26,232 Z",                         lx: 84,  ly: 208, label: "SA6 Huánuco" },
    { key: "pasco",         fill: "#12582e", d: "M126,184 L224,174 L242,232 L148,236 Z",                      lx: 184, ly: 210, label: "SA7 Pasco" },
    { key: "junin",         fill: "#104c28", d: "M26,232 L148,236 L176,294 L42,292 Z",                         lx: 102, ly: 268, label: "SA9 Junín" },
    { key: "cusco",         fill: "#0e4223", d: "M148,236 L242,232 L256,308 L176,294 Z",                      lx: 204, ly: 274, label: "SA8 Cusco" },
    { key: "ayacucho",      fill: "#0c381e", d: "M42,292 L176,294 L182,362 L66,364 Z",                         lx: 112, ly: 332, label: "SA10 Ayacucho" },
    { key: "puno",          fill: "#0a2f19", d: "M176,294 L256,308 L288,364 L182,362 Z",                      lx: 232, ly: 336, label: "SA11 Puno" }
  ];

  const REGIONES_YUCA = {
    loreto: {
      code: "S1", name: "Loreto", region: "Selva Baja (Omagua)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 26, airHum: 85, soilTemp: 26.5, soilHum: 80, soilPh: 6.5 }, limits: { airTemp: { min: 21, max: 31 }, airHum: { min: 80, max: 90 }, soilTemp: { min: 24, max: 29 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 6.0, max: 7.0 } } },
        altura:    { label: "De altura", values: { airTemp: 26, airHum: 85, soilTemp: 26.5, soilHum: 62.5, soilPh: 5.0 }, limits: { airTemp: { min: 21, max: 31 }, airHum: { min: 80, max: 90 }, soilTemp: { min: 24, max: 29 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 4.5, max: 5.5 } } }
      }
    },
    ucayali: {
      code: "S2", name: "Ucayali", region: "Selva Baja (Omagua)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 27, airHum: 81.5, soilTemp: 27, soilHum: 80, soilPh: 7.1 }, limits: { airTemp: { min: 21, max: 33 }, airHum: { min: 75, max: 88 }, soilTemp: { min: 24, max: 30 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 6.0, max: 8.3 } } },
        altura:    { label: "De altura", values: { airTemp: 27, airHum: 81.5, soilTemp: 27, soilHum: 62.5, soilPh: 4.9 }, limits: { airTemp: { min: 21, max: 33 }, airHum: { min: 75, max: 88 }, soilTemp: { min: 24, max: 30 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 4.0, max: 5.8 } } }
      }
    },
    amazonas: {
      code: "S3", name: "Amazonas", region: "Selva Alta / Baja", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 25.5, airHum: 80, soilTemp: 25.5, soilHum: 80, soilPh: 6.6 }, limits: { airTemp: { min: 20, max: 31 }, airHum: { min: 70, max: 90 }, soilTemp: { min: 23, max: 28 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 5.5, max: 7.8 } } },
        altura:    { label: "De altura", values: { airTemp: 25.5, airHum: 80, soilTemp: 25.5, soilHum: 62.5, soilPh: 6.3 }, limits: { airTemp: { min: 20, max: 31 }, airHum: { min: 70, max: 90 }, soilTemp: { min: 23, max: 28 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 5.5, max: 7.2 } } }
      }
    },
    madre_de_dios: {
      code: "S4", name: "Madre de Dios", region: "Selva Baja (Omagua)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 25.5, airHum: 75, soilTemp: 25.5, soilHum: 80, soilPh: 5.95 }, limits: { airTemp: { min: 20, max: 31 }, airHum: { min: 70, max: 80 }, soilTemp: { min: 23, max: 28 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 5.9, max: 6.0 } } },
        altura:    { label: "De altura", values: { airTemp: 25.5, airHum: 75, soilTemp: 25.5, soilHum: 62.5, soilPh: 4.9 }, limits: { airTemp: { min: 20, max: 31 }, airHum: { min: 70, max: 80 }, soilTemp: { min: 23, max: 28 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 4.0, max: 5.8 } } }
      }
    },
    san_martin: {
      code: "S5", name: "San Martín", region: "Selva Alta (Rupa-Rupa)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 27, airHum: 77.5, soilTemp: 26.5, soilHum: 80, soilPh: 6.25 }, limits: { airTemp: { min: 21, max: 33 }, airHum: { min: 70, max: 85 }, soilTemp: { min: 24, max: 29 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 5.5, max: 7.0 } } },
        altura:    { label: "De altura", values: { airTemp: 27, airHum: 77.5, soilTemp: 26.5, soilHum: 62.5, soilPh: 5.6 }, limits: { airTemp: { min: 21, max: 33 }, airHum: { min: 70, max: 85 }, soilTemp: { min: 24, max: 29 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 5.2, max: 6.0 } } }
      }
    },
    huanuco: {
      code: "SA6", name: "Huánuco", region: "Selva Alta (Rupa-Rupa)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 25, airHum: 82.5, soilTemp: 24.5, soilHum: 80, soilPh: 6.6 }, limits: { airTemp: { min: 19, max: 31 }, airHum: { min: 75, max: 90 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 5.8, max: 7.4 } } },
        altura:    { label: "De altura", values: { airTemp: 25, airHum: 82.5, soilTemp: 24.5, soilHum: 62.5, soilPh: 4.65 }, limits: { airTemp: { min: 19, max: 31 }, airHum: { min: 75, max: 90 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 3.9, max: 5.4 } } }
      }
    },
    pasco: {
      code: "SA7", name: "Pasco", region: "Selva Alta (Rupa-Rupa)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 25, airHum: 82.5, soilTemp: 24.5, soilHum: 80, soilPh: 5.5 }, limits: { airTemp: { min: 19, max: 31 }, airHum: { min: 75, max: 90 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 5.0, max: 6.0 } } },
        altura:    { label: "De altura", values: { airTemp: 25, airHum: 82.5, soilTemp: 24.5, soilHum: 62.5, soilPh: 4.75 }, limits: { airTemp: { min: 19, max: 31 }, airHum: { min: 75, max: 90 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 4.3, max: 5.2 } } }
      }
    },
    cusco: {
      code: "SA8", name: "Cusco", region: "Selva Alta (Rupa-Rupa)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 25, airHum: 77.5, soilTemp: 24.5, soilHum: 80, soilPh: 6.25 }, limits: { airTemp: { min: 18, max: 32 }, airHum: { min: 70, max: 85 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 5.5, max: 7.0 } } },
        altura:    { label: "De altura", values: { airTemp: 25, airHum: 77.5, soilTemp: 24.5, soilHum: 62.5, soilPh: 4.75 }, limits: { airTemp: { min: 18, max: 32 }, airHum: { min: 70, max: 85 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 4.0, max: 5.5 } } }
      }
    },
    junin: {
      code: "SA9", name: "Junín", region: "Selva Alta (Rupa-Rupa)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 25, airHum: 79, soilTemp: 24.5, soilHum: 80, soilPh: 6.5 }, limits: { airTemp: { min: 19, max: 31 }, airHum: { min: 70, max: 88 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 5.5, max: 7.5 } } },
        altura:    { label: "De altura", values: { airTemp: 25, airHum: 79, soilTemp: 24.5, soilHum: 62.5, soilPh: 5.0 }, limits: { airTemp: { min: 19, max: 31 }, airHum: { min: 70, max: 88 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 4.0, max: 6.0 } } }
      }
    },
    ayacucho: {
      code: "SA10", name: "Ayacucho", region: "Selva Alta (Rupa-Rupa)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 24.5, airHum: 77.5, soilTemp: 24.5, soilHum: 80, soilPh: 6.15 }, limits: { airTemp: { min: 18, max: 31 }, airHum: { min: 70, max: 85 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 5.5, max: 6.8 } } },
        altura:    { label: "De altura", values: { airTemp: 24.5, airHum: 77.5, soilTemp: 24.5, soilHum: 62.5, soilPh: 5.0 }, limits: { airTemp: { min: 18, max: 31 }, airHum: { min: 70, max: 85 }, soilTemp: { min: 22, max: 27 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 4.5, max: 5.5 } } }
      }
    },
    puno: {
      code: "SA11", name: "Puno", region: "Selva Alta (Rupa-Rupa)", activeSubzone: "inundable",
      subzonas: {
        inundable: { label: "Inundable", values: { airTemp: 23, airHum: 85, soilTemp: 23.5, soilHum: 80, soilPh: 5.55 }, limits: { airTemp: { min: 17, max: 29 }, airHum: { min: 80, max: 90 }, soilTemp: { min: 21, max: 26 }, soilHum: { min: 70, max: 90 }, soilPh: { min: 5.0, max: 6.1 } } },
        altura:    { label: "De altura", values: { airTemp: 23, airHum: 85, soilTemp: 23.5, soilHum: 62.5, soilPh: 4.85 }, limits: { airTemp: { min: 17, max: 29 }, airHum: { min: 80, max: 90 }, soilTemp: { min: 21, max: 26 }, soilHum: { min: 50, max: 75 }, soilPh: { min: 4.5, max: 5.2 } } }
      }
    }
  };

  function ensureStyles() {
    if (document.getElementById("qs-simulador-css")) return;
    const style = document.createElement("style");
    style.id = "qs-simulador-css";
    style.textContent = `
      .qs-wrap { display: grid; gap: 16px; color: #eef6f0; padding-bottom: 24px; }
      .qs-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
      .qs-top h2 { margin: 0; font-size: 1.5rem; }
      .qs-actions { display: flex; gap: 8px; flex-wrap: wrap; }
      .qs-btn { padding: 8px 14px; border-radius: 8px; border: 1px solid #4ade80; background: #1b432d; color: #eef6f0; font-weight: 600; cursor: pointer; }
      .qs-btn.ghost { background: #143223; border-color: #3c7557; }
      .qs-grid { display: grid; grid-template-columns: 310px 1fr; gap: 16px; align-items: start; }
      @media (max-width: 860px) { .qs-grid { grid-template-columns: 1fr; } }
      .qs-box { background: #0e2419; border: 1px solid #244a36; border-radius: 12px; padding: 14px; }
      .qs-select { width: 100%; padding: 9px 10px; border-radius: 8px; border: 1.5px solid #d99b26; background: #143223; color: #fff; font-size: 0.98rem; }
      .qs-sub-toggle { display: flex; gap: 8px; margin-top: 10px; }
      .qs-sub-btn { flex: 1; padding: 7px 8px; border-radius: 8px; border: 1px solid #3c7557; background: #143223; color: #cbd5e1; font-weight: 600; cursor: pointer; font-size: 0.85rem; }
      .qs-sub-btn.active { background: #2d7a4f; color: #fff; border-color: #4ade80; }
      .qs-row { margin-top: 12px; }
      .qs-row label { display: flex; justify-content: space-between; font-size: 0.88rem; margin-bottom: 4px; }
      .qs-row input[type="range"] { width: 100%; accent-color: #4ade80; cursor: pointer; }
      .qs-stack { display: grid; gap: 14px; }
      .qs-map-grid { display: grid; grid-template-columns: 390px 1fr; gap: 14px; align-items: center; }
      @media (max-width: 820px) { .qs-map-grid { grid-template-columns: 1fr; } }
      .qs-zone { cursor: pointer; stroke: #0e2419; stroke-width: 2; stroke-linejoin: round; }
      .qs-zone.active { stroke: #f59e0b; stroke-width: 3.5; }
      .qs-label { font-size: 11px; font-weight: 700; pointer-events: none; paint-order: stroke; stroke: rgba(7, 20, 14, 0.82); stroke-width: 3px; }
      .qs-legend { display: grid; gap: 8px; font-size: 0.9rem; }
      .qs-legend-item { display: flex; align-items: center; gap: 8px; }
      .qs-swatch { width: 15px; height: 15px; border-radius: 4px; flex: 0 0 auto; }
      .qs-farmer { background: #f5f7f5; color: #132219; border-radius: 14px; padding: 16px; display: grid; gap: 12px; }
      .qs-farmer-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; }
      .qs-farmer h3 { margin: 0; font-size: 1.15rem; }
      .qs-pill { background: #dcebe2; color: #163624; padding: 4px 10px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; }
      .qs-alert { padding: 12px 14px; border-radius: 9px; color: #fff; background: #b92b1e; font-size: 0.94rem; line-height: 1.45; }
      .qs-alert.ok { background: #1f6f43; }
      .qs-alert ul { margin: 6px 0 0; padding-left: 18px; }
      .qs-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(165px, 1fr)); gap: 10px; }
      .qs-card { border: 1.5px solid #2d7a4f; border-radius: 10px; padding: 10px; background: #fff; text-align: left; color: inherit; cursor: pointer; display: grid; gap: 4px; }
      .qs-card.bad { border-color: #c93b2b; background: #fdf1f0; }
      .qs-card.selected { outline: 2px solid #0f172a; }
      .qs-card small, .qs-card em, .qs-tip { display: block; font-style: normal; font-size: 0.78rem; }
      .qs-card small, .qs-card em { color: #475569; }
      .qs-tip { color: #991b1b; font-weight: 600; margin-top: 2px; }
      .qs-card strong { display: block; font-size: 1.25rem; }
      .qs-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; margin-top: 8px; }
      .qs-table th, .qs-table td { padding: 7px; border-bottom: 1px solid #244a36; text-align: left; }
      .qs-table input { width: 84px; padding: 5px 7px; border-radius: 6px; border: 1px solid #3c7557; background: #143223; color: #fff; }
    `;
    document.head.appendChild(style);
  }

  function mount(rootEl) {
    if (!rootEl) return null;
    ensureStyles();

    const data = JSON.parse(JSON.stringify(REGIONES_YUCA));
    let currentKey = "loreto";
    let selectedFactor = "soilHum";
    let limitsOpen = true;

    const pathsSvg = MAP_SHAPES.map(
      (s) => `<path class="qs-zone" data-zone="${s.key}" fill="${s.fill}" d="${s.d}" />`
    ).join("");
    const labelsSvg = MAP_SHAPES.map(
      (s) => `<text class="qs-label" x="${s.lx}" y="${s.ly}">${s.label}</text>`
    ).join("");

    rootEl.innerHTML = `
      <div class="qs-wrap">
        <div class="qs-top">
          <h2>Prueba el sistema — Selva del Perú (S1 – SA11)</h2>
          <div class="qs-actions">
            <button type="button" class="qs-btn ghost" id="qs-reset-sub">Restablecer subzona</button>
            <button type="button" class="qs-btn" id="qs-edit-minmax">Editar mín / máx</button>
          </div>
        </div>
        <div class="qs-grid">
          <aside class="qs-box">
            <label for="qs-zone"><strong>Elige la región</strong></label>
            <select id="qs-zone" class="qs-select" style="margin-top:6px">
              ${Object.entries(REGIONES_YUCA).map(([k, z]) => `<option value="${k}">${z.code} · ${z.name}</option>`).join("")}
            </select>
            <div class="qs-sub-toggle" id="qs-sub-toggle">
              <button type="button" class="qs-sub-btn" data-sub="inundable">Inundable</button>
              <button type="button" class="qs-sub-btn" data-sub="altura">De altura</button>
            </div>
            <div id="qs-sliders"></div>
          </aside>
          <div class="qs-stack">
            <section class="qs-box qs-map-grid">
              <svg id="qs-map" viewBox="0 0 420 385" role="img" aria-label="Mapa de las 11 regiones de yuca">
                <g id="qs-zones-layer">${pathsSvg}</g>
                <g id="qs-labels-layer" fill="#f8fafc" text-anchor="middle">${labelsSvg}</g>
              </svg>
              <div class="qs-legend">
                <div class="qs-legend-item"><span class="qs-swatch" style="background:#9be53c"></span><span><strong>Selva Baja (S1, S2, S4)</strong>: Loreto, Ucayali, Madre de Dios</span></div>
                <div class="qs-legend-item"><span class="qs-swatch" style="background:#16763c"></span><span><strong>Selva Alta / Transición (S3, S5–SA11)</strong>: Amazonas, San Martín, Huánuco, Pasco, Cusco, Junín, Ayacucho, Puno</span></div>
                <small style="color:#a7c4b5">Toca cualquiera de los 11 cuadros en el mapa o cámbialo en el selector.</small>
              </div>
            </section>
            <section class="qs-farmer">
              <div class="qs-farmer-top">
                <h3 id="qs-title"></h3>
                <span class="qs-pill" id="qs-region"></span>
              </div>
              <div class="qs-alert" id="qs-alert"></div>
              <div class="qs-cards" id="qs-cards"></div>
            </section>
            <section class="qs-box" id="qs-limits-box">
              <strong>Rangos mínimo y máximo de esta subzona</strong>
              <table class="qs-table">
                <thead><tr><th>Factor</th><th>Mínimo</th><th>Máximo</th></tr></thead>
                <tbody id="qs-limits"></tbody>
              </table>
            </section>
          </div>
        </div>
      </div>
    `;

    const zoneSelect = rootEl.querySelector("#qs-zone");
    const subToggle = rootEl.querySelector("#qs-sub-toggle");
    const slidersEl = rootEl.querySelector("#qs-sliders");
    const cardsEl = rootEl.querySelector("#qs-cards");
    const limitsEl = rootEl.querySelector("#qs-limits");
    const limitsBox = rootEl.querySelector("#qs-limits-box");
    const zonesLayer = rootEl.querySelector("#qs-zones-layer");
    const labelsLayer = rootEl.querySelector("#qs-labels-layer");
    const mapEl = rootEl.querySelector("#qs-map");

    function getActiveSub() {
      const reg = data[currentKey] || data.loreto;
      return { reg, sub: reg.subzonas[reg.activeSubzone] };
    }

    function render() {
      const { reg, sub } = getActiveSub();
      zoneSelect.value = currentKey;

      subToggle.querySelectorAll(".qs-sub-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.sub === reg.activeSubzone);
      });

      const activePath = zonesLayer.querySelector(`.qs-zone[data-zone="${currentKey}"]`);
      zonesLayer.querySelectorAll(".qs-zone").forEach((el) => el.classList.toggle("active", el.dataset.zone === currentKey));
      if (activePath) zonesLayer.appendChild(activePath);
      mapEl.appendChild(labelsLayer);
      limitsBox.style.display = limitsOpen ? "" : "none";

      slidersEl.innerHTML = FACTORS.map((f) => `
        <div class="qs-row">
          <label for="qs-r-${f.key}"><span>${f.label}</span><strong>${sub.values[f.key]} ${f.unit}</strong></label>
          <input id="qs-r-${f.key}" type="range" data-k="${f.key}" min="${f.min}" max="${f.max}" step="${f.step}" value="${sub.values[f.key]}">
        </div>
      `).join("");

      rootEl.querySelector("#qs-title").textContent = `Chacra de yuca en ${reg.name} (${reg.code})`;
      rootEl.querySelector("#qs-region").textContent = `${reg.region} · ${sub.label}`;

      const alerts = [];
      cardsEl.innerHTML = FACTORS.map((f) => {
        const val = sub.values[f.key];
        const lim = sub.limits[f.key];
        const isLow = val < lim.min;
        const isHigh = val > lim.max;
        const ok = !isLow && !isHigh;
        const status = isLow ? "▼ Bajo" : isHigh ? "▲ Muy alto" : "✓ Bien";
        const advice = isLow ? f.lowMsg : isHigh ? f.highMsg : "";

        if (!ok) {
          alerts.push(`<li><strong>${f.label} (${status}):</strong> ${advice}</li>`);
        }

        return `
          <button type="button" class="qs-card ${ok ? "" : "bad"} ${f.key === selectedFactor ? "selected" : ""}" data-k="${f.key}">
            <small>${f.label}</small>
            <strong>${val} ${f.unit}</strong>
            <span>${status}</span>
            <em>Rango: ${lim.min} – ${lim.max} ${f.unit}</em>
            ${advice ? `<span class="qs-tip">${advice}</span>` : ""}
          </button>
        `;
      }).join("");

      const alertEl = rootEl.querySelector("#qs-alert");
      alertEl.className = `qs-alert ${alerts.length ? "" : "ok"}`;
      alertEl.innerHTML = alerts.length
        ? `<strong>⚠ Atención en la chacra (fuera de rango):</strong><ul>${alerts.join("")}</ul>`
        : "✓ Todo está tranquilo: la chacra está dentro de los rangos de esta subzona.";

      limitsEl.innerHTML = FACTORS.map((f) => `
        <tr>
          <td>${f.label} ${f.unit ? `(${f.unit})` : ""}</td>
          <td><input type="number" step="${f.step}" data-k="${f.key}" data-b="min" value="${sub.limits[f.key].min}"></td>
          <td><input type="number" step="${f.step}" data-k="${f.key}" data-b="max" value="${sub.limits[f.key].max}"></td>
        </tr>
      `).join("");
    }

    const onZoneChange = (e) => { currentKey = e.target.value; render(); };
    const onSubClick = (e) => {
      const btn = e.target.closest("[data-sub]");
      if (!btn) return;
      data[currentKey].activeSubzone = btn.dataset.sub;
      render();
    };
    const onMapClick = (e) => {
      const p = e.target.closest("[data-zone]");
      if (p && data[p.dataset.zone]) { currentKey = p.dataset.zone; render(); }
    };
    const onSliderInput = (e) => {
      const inp = e.target.closest("[data-k]");
      if (!inp) return;
      const { sub } = getActiveSub();
      sub.values[inp.dataset.k] = Number(inp.value);
      selectedFactor = inp.dataset.k;
      render();
      rootEl.querySelector(`#qs-r-${inp.dataset.k}`)?.focus();
    };
    const onCardClick = (e) => { const btn = e.target.closest("[data-k]"); if (btn) { selectedFactor = btn.dataset.k; render(); } };
    const onLimitChange = (e) => {
      const inp = e.target.closest("[data-k]");
      if (!inp) return;
      const { sub } = getActiveSub();
      const lim = sub.limits[inp.dataset.k];
      const num = Number(inp.value);
      if (Number.isNaN(num)) return;
      lim[inp.dataset.b] = num;
      if (lim.min > lim.max) lim.max = lim.min;
      render();
    };
    const onResetSub = () => {
      const reg = data[currentKey];
      const subKey = reg.activeSubzone;
      reg.subzonas[subKey] = JSON.parse(JSON.stringify(REGIONES_YUCA[currentKey].subzonas[subKey]));
      render();
    };
    const onToggleLimits = () => {
      limitsOpen = !limitsOpen;
      render();
      if (limitsOpen) limitsBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    zoneSelect.addEventListener("change", onZoneChange);
    subToggle.addEventListener("click", onSubClick);
    zonesLayer.addEventListener("click", onMapClick);
    slidersEl.addEventListener("input", onSliderInput);
    cardsEl.addEventListener("click", onCardClick);
    limitsEl.addEventListener("change", onLimitChange);
    rootEl.querySelector("#qs-reset-sub").addEventListener("click", onResetSub);
    rootEl.querySelector("#qs-edit-minmax").addEventListener("click", onToggleLimits);

    render();

    return {
      destroy() {
        zoneSelect.removeEventListener("change", onZoneChange);
        subToggle.removeEventListener("click", onSubClick);
        zonesLayer.removeEventListener("click", onMapClick);
        slidersEl.removeEventListener("input", onSliderInput);
        cardsEl.removeEventListener("click", onCardClick);
        limitsEl.removeEventListener("change", onLimitChange);
        rootEl.innerHTML = "";
      }
    };
  }

  let activeInstance = null;

  window.Rumu_AllpaApp = Object.assign(window.Rumu_AllpaApp || {}, {
    REGIONES_YUCA,
    mountSimulator(rootEl) {
      activeInstance?.destroy();
      activeInstance = mount(rootEl);
      return activeInstance;
    },
    unmountSimulator() {
      activeInstance?.destroy();
      activeInstance = null;
    }
  });
})();
