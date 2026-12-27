(() => {
  const FACTORS = [
    { key: "airTemp",  label: "Temperatura del aire",     unit: "°C", min: 10, max: 45,  step: 0.5 },
    { key: "airHum",   label: "Humedad del aire",         unit: "%",  min: 10, max: 100, step: 1 },
    { key: "soilTemp", label: "Temperatura de la tierra", unit: "°C", min: 10, max: 42,  step: 0.5 },
    { key: "soilHum",  label: "Humedad de la tierra",     unit: "%",  min: 5,  max: 100, step: 1 },
    { key: "soilPh",   label: "Acidez de la tierra (pH)", unit: "",   min: 3,  max: 9,   step: 0.1 }
  ];

  // Datos extraídos de "cultivo de yuca en la amazonia.xlsx" (S1 a SA11)
  const REGIONES_YUCA = {
    loreto: {
      code: "S1",
      name: "Loreto",
      region: "Selva Baja (Omagua)",
      mapZone: "loreto",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 26, airHum: 85, soilTemp: 26.5, soilHum: 80, soilPh: 6.5 },
          limits: {
            airTemp:  { min: 21,  max: 31 },
            airHum:   { min: 80,  max: 90 },
            soilTemp: { min: 24,  max: 29 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 6.0, max: 7.0 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 26, airHum: 85, soilTemp: 26.5, soilHum: 62.5, soilPh: 5.0 },
          limits: {
            airTemp:  { min: 21,  max: 31 },
            airHum:   { min: 80,  max: 90 },
            soilTemp: { min: 24,  max: 29 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 4.5, max: 5.5 }
          }
        }
      }
    },
    ucayali: {
      code: "S2",
      name: "Ucayali",
      region: "Selva Baja (Omagua)",
      mapZone: "ucayali",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 27, airHum: 81.5, soilTemp: 27, soilHum: 80, soilPh: 7.1 },
          limits: {
            airTemp:  { min: 21,  max: 33 },
            airHum:   { min: 75,  max: 88 },
            soilTemp: { min: 24,  max: 30 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 6.0, max: 8.3 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 27, airHum: 81.5, soilTemp: 27, soilHum: 62.5, soilPh: 4.9 },
          limits: {
            airTemp:  { min: 21,  max: 33 },
            airHum:   { min: 75,  max: 88 },
            soilTemp: { min: 24,  max: 30 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 4.0, max: 5.8 }
          }
        }
      }
    },
    amazonas: {
      code: "S3",
      name: "Amazonas",
      region: "Selva Alta / Baja",
      mapZone: "san_martin",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 25.5, airHum: 80, soilTemp: 25.5, soilHum: 80, soilPh: 6.6 },
          limits: {
            airTemp:  { min: 20,  max: 31 },
            airHum:   { min: 70,  max: 90 },
            soilTemp: { min: 23,  max: 28 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 5.5, max: 7.8 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 25.5, airHum: 80, soilTemp: 25.5, soilHum: 62.5, soilPh: 6.3 },
          limits: {
            airTemp:  { min: 20,  max: 31 },
            airHum:   { min: 70,  max: 90 },
            soilTemp: { min: 23,  max: 28 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 5.5, max: 7.2 }
          }
        }
      }
    },
    madre_de_dios: {
      code: "S4",
      name: "Madre de Dios",
      region: "Selva Baja (Omagua)",
      mapZone: "madre_de_dios",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 25.5, airHum: 75, soilTemp: 25.5, soilHum: 80, soilPh: 5.95 },
          limits: {
            airTemp:  { min: 20,  max: 31 },
            airHum:   { min: 70,  max: 80 },
            soilTemp: { min: 23,  max: 28 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 5.9, max: 6.0 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 25.5, airHum: 75, soilTemp: 25.5, soilHum: 62.5, soilPh: 4.9 },
          limits: {
            airTemp:  { min: 20,  max: 31 },
            airHum:   { min: 70,  max: 80 },
            soilTemp: { min: 23,  max: 28 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 4.0, max: 5.8 }
          }
        }
      }
    },
    san_martin: {
      code: "S5",
      name: "San Martín",
      region: "Selva Alta (Rupa-Rupa)",
      mapZone: "san_martin",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 27, airHum: 77.5, soilTemp: 26.5, soilHum: 80, soilPh: 6.25 },
          limits: {
            airTemp:  { min: 21,  max: 33 },
            airHum:   { min: 70,  max: 85 },
            soilTemp: { min: 24,  max: 29 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 5.5, max: 7.0 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 27, airHum: 77.5, soilTemp: 26.5, soilHum: 62.5, soilPh: 5.6 },
          limits: {
            airTemp:  { min: 21,  max: 33 },
            airHum:   { min: 70,  max: 85 },
            soilTemp: { min: 24,  max: 29 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 5.2, max: 6.0 }
          }
        }
      }
    },
    huanuco: {
      code: "SA6",
      name: "Huánuco",
      region: "Selva Alta (Rupa-Rupa)",
      mapZone: "huanuco",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 25, airHum: 82.5, soilTemp: 24.5, soilHum: 80, soilPh: 6.6 },
          limits: {
            airTemp:  { min: 19,  max: 31 },
            airHum:   { min: 75,  max: 90 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 5.8, max: 7.4 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 25, airHum: 82.5, soilTemp: 24.5, soilHum: 62.5, soilPh: 4.65 },
          limits: {
            airTemp:  { min: 19,  max: 31 },
            airHum:   { min: 75,  max: 90 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 3.9, max: 5.4 }
          }
        }
      }
    },
    pasco: {
      code: "SA7",
      name: "Pasco",
      region: "Selva Alta (Rupa-Rupa)",
      mapZone: "huanuco",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 25, airHum: 82.5, soilTemp: 24.5, soilHum: 80, soilPh: 5.5 },
          limits: {
            airTemp:  { min: 19,  max: 31 },
            airHum:   { min: 75,  max: 90 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 5.0, max: 6.0 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 25, airHum: 82.5, soilTemp: 24.5, soilHum: 62.5, soilPh: 4.75 },
          limits: {
            airTemp:  { min: 19,  max: 31 },
            airHum:   { min: 75,  max: 90 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 4.3, max: 5.2 }
          }
        }
      }
    },
    cusco: {
      code: "SA8",
      name: "Cusco",
      region: "Selva Alta (Rupa-Rupa)",
      mapZone: "junin_cusco",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 25, airHum: 77.5, soilTemp: 24.5, soilHum: 80, soilPh: 6.25 },
          limits: {
            airTemp:  { min: 18,  max: 32 },
            airHum:   { min: 70,  max: 85 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 5.5, max: 7.0 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 25, airHum: 77.5, soilTemp: 24.5, soilHum: 62.5, soilPh: 4.75 },
          limits: {
            airTemp:  { min: 18,  max: 32 },
            airHum:   { min: 70,  max: 85 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 4.0, max: 5.5 }
          }
        }
      }
    },
    junin: {
      code: "SA9",
      name: "Junín",
      region: "Selva Alta (Rupa-Rupa)",
      mapZone: "junin_cusco",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 25, airHum: 79, soilTemp: 24.5, soilHum: 80, soilPh: 6.5 },
          limits: {
            airTemp:  { min: 19,  max: 31 },
            airHum:   { min: 70,  max: 88 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 5.5, max: 7.5 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 25, airHum: 79, soilTemp: 24.5, soilHum: 62.5, soilPh: 5.0 },
          limits: {
            airTemp:  { min: 19,  max: 31 },
            airHum:   { min: 70,  max: 88 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 4.0, max: 6.0 }
          }
        }
      }
    },
    ayacucho: {
      code: "SA10",
      name: "Ayacucho",
      region: "Selva Alta (Rupa-Rupa)",
      mapZone: "junin_cusco",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 24.5, airHum: 77.5, soilTemp: 24.5, soilHum: 80, soilPh: 6.15 },
          limits: {
            airTemp:  { min: 18,  max: 31 },
            airHum:   { min: 70,  max: 85 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 5.5, max: 6.8 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 24.5, airHum: 77.5, soilTemp: 24.5, soilHum: 62.5, soilPh: 5.0 },
          limits: {
            airTemp:  { min: 18,  max: 31 },
            airHum:   { min: 70,  max: 85 },
            soilTemp: { min: 22,  max: 27 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 4.5, max: 5.5 }
          }
        }
      }
    },
    puno: {
      code: "SA11",
      name: "Puno",
      region: "Selva Alta (Rupa-Rupa)",
      mapZone: "madre_de_dios",
      activeSubzone: "inundable",
      subzonas: {
        inundable: {
          label: "Inundable",
          values: { airTemp: 23, airHum: 85, soilTemp: 23.5, soilHum: 80, soilPh: 5.55 },
          limits: {
            airTemp:  { min: 17,  max: 29 },
            airHum:   { min: 80,  max: 90 },
            soilTemp: { min: 21,  max: 26 },
            soilHum:  { min: 70,  max: 90 },
            soilPh:   { min: 5.0, max: 6.1 }
          }
        },
        altura: {
          label: "De altura",
          values: { airTemp: 23, airHum: 85, soilTemp: 23.5, soilHum: 62.5, soilPh: 4.85 },
          limits: {
            airTemp:  { min: 17,  max: 29 },
            airHum:   { min: 80,  max: 90 },
            soilTemp: { min: 21,  max: 26 },
            soilHum:  { min: 50,  max: 75 },
            soilPh:   { min: 4.5, max: 5.2 }
          }
        }
      }
    }
  };

  function ensureStyles() {
    if (document.getElementById("qs-simulador-css")) return;
    const style = document.createElement("style");
    style.id = "qs-simulador-css";
    style.textContent = `
      .qs-wrap { display: grid; gap: 16px; color: #eef6f0; }
      .qs-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
      .qs-top h2 { margin: 0; font-size: 1.5rem; }
      .qs-btn {
        padding: 8px 14px; border-radius: 8px; border: 1px solid #4ade80;
        background: #1b432d; color: #eef6f0; font-weight: 600; cursor: pointer;
      }
      .qs-grid { display: grid; grid-template-columns: 310px 1fr; gap: 16px; align-items: start; }
      @media (max-width: 860px) { .qs-grid { grid-template-columns: 1fr; } }
      .qs-box { background: #0e2419; border: 1px solid #244a36; border-radius: 12px; padding: 14px; }
      .qs-select {
        width: 100%; padding: 9px 10px; border-radius: 8px;
        border: 1.5px solid #d99b26; background: #143223; color: #fff; font-size: 0.98rem;
      }
      .qs-sub-toggle { display: flex; gap: 8px; margin-top: 10px; }
      .qs-sub-btn {
        flex: 1; padding: 7px 8px; border-radius: 8px; border: 1px solid #3c7557;
        background: #143223; color: #cbd5e1; font-weight: 600; cursor: pointer; font-size: 0.85rem;
      }
      .qs-sub-btn.active { background: #2d7a4f; color: #fff; border-color: #4ade80; }
      .qs-row { margin-top: 12px; }
      .qs-row label { display: flex; justify-content: space-between; font-size: 0.88rem; margin-bottom: 4px; }
      .qs-row input[type="range"] { width: 100%; accent-color: #4ade80; cursor: pointer; }
      .qs-stack { display: grid; gap: 14px; }
      .qs-map-grid { display: grid; grid-template-columns: 300px 1fr; gap: 14px; align-items: center; }
      @media (max-width: 720px) { .qs-map-grid { grid-template-columns: 1fr; } }
      .qs-zone { cursor: pointer; stroke: #0e2419; stroke-width: 2; stroke-linejoin: round; }
      .qs-zone.active { stroke: #f59e0b; stroke-width: 3.5; }
      .qs-label {
        font-size: 12px; font-weight: 700; pointer-events: none;
        paint-order: stroke; stroke: rgba(7, 20, 14, 0.75); stroke-width: 3px;
      }
      .qs-legend { display: grid; gap: 8px; font-size: 0.9rem; }
      .qs-legend-item { display: flex; align-items: center; gap: 8px; }
      .qs-swatch { width: 15px; height: 15px; border-radius: 4px; flex: 0 0 auto; }
      .qs-farmer { background: #f5f7f5; color: #132219; border-radius: 14px; padding: 16px; display: grid; gap: 12px; }
      .qs-farmer-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; }
      .qs-farmer h3 { margin: 0; font-size: 1.15rem; }
      .qs-pill { background: #dcebe2; color: #163624; padding: 4px 10px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; }
      .qs-alert { padding: 11px 13px; border-radius: 9px; color: #fff; background: #b92b1e; font-size: 0.94rem; }
      .qs-alert.ok { background: #1f6f43; }
      .qs-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 10px; }
      .qs-card {
        border: 1.5px solid #2d7a4f; border-radius: 10px; padding: 10px;
        background: #fff; text-align: left; color: inherit; cursor: pointer;
      }
      .qs-card.bad { border-color: #c93b2b; background: #fdf1f0; }
      .qs-card.selected { outline: 2px solid #0f172a; }
      .qs-card small, .qs-card em { display: block; font-style: normal; color: #475569; font-size: 0.78rem; }
      .qs-card strong { display: block; font-size: 1.25rem; margin: 4px 0; }
      .qs-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; margin-top: 6px; }
      .qs-table th, .qs-table td { padding: 7px; border-bottom: 1px solid #244a36; text-align: left; }
      .qs-table input {
        width: 78px; padding: 5px 7px; border-radius: 6px;
        border: 1px solid #3c7557; background: #143223; color: #fff;
      }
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

    rootEl.innerHTML = `
      <div class="qs-wrap">
        <div class="qs-top">
          <h2>Prueba el sistema — Selva del Perú</h2>
          <button type="button" class="qs-btn" id="qs-edit-minmax">Editar mín / máx</button>
        </div>
        <div class="qs-grid">
          <aside class="qs-box">
            <label for="qs-zone"><strong>Elige la región (S1 – SA11)</strong></label>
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
              <svg id="qs-map" viewBox="0 0 320 390" role="img" aria-label="Mapa de la selva peruana">
                <path fill="#1b432d" stroke="#0e2419" stroke-width="3" stroke-linejoin="round"
                      d="M78,18 L124,10 L166,28 L206,22 L252,58 L302,118 L286,166 L268,190 L292,244 L304,334 L274,378 L216,374 L178,382 L132,342 L102,302 L92,258 L76,184 L68,94 Z" />
                <g id="qs-zones-layer">
                  <path class="qs-zone" data-zone="loreto" fill="#9be53c" d="M78,18 L124,10 L166,28 L206,22 L252,58 L302,118 L286,166 L242,192 L186,192 L158,184 L138,154 L106,112 L84,68 Z" />
                  <path class="qs-zone" data-zone="ucayali" fill="#9be53c" d="M158,184 L186,192 L242,192 L268,190 L292,244 L256,284 L194,284 L164,238 Z" />
                  <path class="qs-zone" data-zone="madre_de_dios" fill="#9be53c" d="M194,284 L256,284 L292,286 L304,334 L274,378 L216,374 L182,328 Z" />
                  <path class="qs-zone" data-zone="san_martin" fill="#16803c" d="M68,94 L106,112 L138,154 L158,184 L122,208 L76,184 Z" />
                  <path class="qs-zone" data-zone="huanuco" fill="#15803d" d="M76,184 L122,208 L158,184 L164,238 L146,278 L92,258 Z" />
                  <path class="qs-zone" data-zone="junin_cusco" fill="#14532d" d="M92,258 L146,278 L164,238 L194,284 L182,328 L216,374 L178,382 L132,342 L102,302 Z" />
                </g>
                <g id="qs-labels-layer" fill="#f8fafc" text-anchor="middle">
                  <text class="qs-label" x="192" y="106">Loreto</text>
                  <text class="qs-label" x="228" y="238">Ucayali</text>
                  <text class="qs-label" x="246" y="336">Madre de Dios</text>
                  <text class="qs-label" x="112" y="158">San Martín</text>
                  <text class="qs-label" x="118" y="234">Huánuco</text>
                  <text class="qs-label" x="150" y="328">Junín / Cusco</text>
                </g>
              </svg>
              <div class="qs-legend">
                <div class="qs-legend-item"><span class="qs-swatch" style="background:#9be53c"></span><span><strong>Selva Baja</strong>: Loreto, Ucayali, Madre de Dios</span></div>
                <div class="qs-legend-item"><span class="qs-swatch" style="background:#15803d"></span><span><strong>Selva Alta</strong>: San Martín, Huánuco, Pasco, Junín, Cusco, Ayacucho, Puno</span></div>
                <small style="color:#a7c4b5">pH recomendado yuca: 5.5–7.0 · Temp. media: 25–29 °C (óptimo ~30 °C).</small>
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

      const activePath = zonesLayer.querySelector(`.qs-zone[data-zone="${reg.mapZone}"]`);
      zonesLayer.querySelectorAll(".qs-zone").forEach((el) => el.classList.toggle("active", el.dataset.zone === reg.mapZone));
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
        const ok = val >= lim.min && val <= lim.max;
        const status = val < lim.min ? "▼ Bajo" : val > lim.max ? "▲ Muy alto" : "✓ Bien";
        if (!ok) alerts.push(`${f.label} (${status})`);
        return `
          <button type="button" class="qs-card ${ok ? "" : "bad"} ${f.key === selectedFactor ? "selected" : ""}" data-k="${f.key}">
            <small>${f.label}</small>
            <strong>${val} ${f.unit}</strong>
            <span>${status}</span>
            <em>Rango: ${lim.min} – ${lim.max} ${f.unit}</em>
          </button>
        `;
      }).join("");

      const alertEl = rootEl.querySelector("#qs-alert");
      alertEl.className = `qs-alert ${alerts.length ? "" : "ok"}`;
      alertEl.textContent = alerts.length
        ? `⚠ Fuera de rango: ${alerts.join(", ")}.`
        : "✓ Todos los factores están dentro del rango configurado para esta subzona.";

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
      if (!p) return;
      const z = p.dataset.zone;
      const match = Object.entries(data).find(([, item]) => item.mapZone === z);
      if (match) { currentKey = match[0]; render(); }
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

  window.QullasuyuApp = Object.assign(window.QullasuyuApp || {}, {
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
