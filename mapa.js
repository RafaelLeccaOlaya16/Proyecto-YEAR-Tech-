// Diseño de las diapositivas
{
  const css = document.createElement("style");
  css.textContent = `
@import url("https://fonts.googleapis.com/css2?family=Baloo+2:wght@700&display=swap");
#canvas .node{width:400px;height:225px;min-height:0;max-width:none;max-height:none;margin:0;padding:0;overflow:hidden;display:block;transform:none;background:#13291d;border:1px solid #7c4d2b;border-radius:14px;box-shadow:0 14px 35px rgba(0,0,0,.35)}
#canvas .node .lamina{display:block;width:100%;height:100%;max-height:none;font:700 16px "Baloo 2",system-ui,sans-serif}
#canvas .foto{position:absolute;left:22px;top:50px;width:356px;height:135px;object-fit:cover;object-position:left top;border:1px solid #7c4d2b;border-radius:10px;background:#0d2116}
#canvas .abrir{position:absolute;bottom:8px;left:22px;font-size:11px;padding:4px 10px;border-radius:6px;border:1px solid #875532;background:#1f442d;color:#f2e3cf;cursor:pointer}
#canvas .node>.qs{display:none}
#canvas .node.expanded>.qs{display:flex;flex-direction:column;position:absolute;inset:0;padding:4px;background:#153322}
#canvas .node .qs svg{flex:1;min-height:0;width:100%;max-height:none}
#canvas .qs p{margin:2px 0;min-height:0;font-size:8px}
#canvas .qs nav{gap:3px;margin:0}
#canvas .qs button{padding:2px 6px;font-size:7px;border-radius:4px}
`;
  document.head.appendChild(css);
}
(() => {
  const T = (x, y, s, z = 24, c = '#123524', a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}">${s}</text>`;
  const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const P = (d, f = 'none', s = 'none', w = 7) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hoja = (x, y, k = 1, f = '#3fae5a') => `<g transform="translate(${x} ${y}) scale(${k})">${P('M0 60V0', 'none', '#7a4b2b') + P('M0 8Q-60 5-65-35Q-15-35 0 8Q5-55 45-65Q55-15 0 8Q35-20 70-5Q45 30 0 8', f)}</g>`;
  const lam = (t, b, d) => `<svg class="lamina" viewBox="0 0 640 360"><rect width="640" height="360" fill="${d ? '#123524' : '#f3f7ea'}"/>${t ? T(36, 58, t, 38, '#123524', 'start') : ''}${b}</svg>`;
  const S = {
    'Rumu Allpa': lam('', '<image href="fondo.jpg" width="640" height="360" preserveAspectRatio="xMidYMid slice"/><rect width="640" height="360" fill="#0b2015" opacity=".5"/>' + T(48, 135, 'Rumu Allpa', 76, '#9be53c', 'start') + T(50, 185, 'La tierra del futuro', 32, '#f2c879', 'start') + T(50, 225, 'Monitoreo de yuca amazónica', 24, '#fff', 'start'), true),
    problema: lam('El problema', '<image href="planta.jpg" x="65" y="95" width="210" height="210" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>' + ['Se pierden cultivos', 'No hay datos', 'Poco acceso a ayuda'].map((t, i) => `<rect x="320" y="${105 + i * 73}" width="285" height="58" rx="12" fill="#fff"/>` + C(345, 134 + i * 73, 9, '#d9663f') + T(368, 142 + i * 73, t, 23, '#123524', 'start')).join('')),
    solucion: lam('La solución', T(36, 95, 'Cinco medidas en un equipo de bajo costo', 22, '#123524', 'start') + [['aire', 'Aire', 'temperatura'], ['humedad_aire', 'Aire', 'humedad'], ['temperatura_suelo', 'Suelo', 'temperatura'], ['humedad_suelo', 'Suelo', 'humedad'], ['ph_suelo', 'Suelo', 'acidez']].map(([f, a, b], i) => `<image href="${f}.jpg" x="${28 + i * 120}" y="148" width="104" height="104" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>` + T(80 + i * 120, 285, a, 23) + T(80 + i * 120, 312, b, 19)).join('')),
    sistema: lam('El sistema', ''),
    'como-funciona': lam('Cómo funciona', C(80, 135, 30, '#ffc83d') + hoja(130, 240) + P('M225 290V150M200 150H250', 'none', '#27598a', 12) + P('M270 150Q340 100 410 150M290 180Q340 145 390 180', 'none', '#e8772e') + P('M425 200L505 140L585 200Z', '#a8482f') + '<rect x="445" y="200" width="120" height="100" fill="#8a5a33"/>' + C(505, 240, 16, '#ff4b3e') + P('M0 300H640', 'none', '#45b36b', 10) + T(320, 340, 'Toca para ver la animación', 22)),
    futuro: lam('A futuro', P('M110 190H530', 'none', '#45b36b', 10) + [[110, 'Probar en una', 'chacra real'], [320, 'Más áreas', 'con radio LoRa'], [530, 'Alertas de', 'luz y sonido']].map(([x, a, b]) => C(x, 190, 55, '#123524') + T(x, 290, a, 22) + T(x, 318, b, 22)).join('') + '<image href="chacra_reaL.jpg" x="55" y="135" width="110" height="110" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>' + P('M320 215V180M298 175Q320 150 342 175M285 160Q320 120 355 160', 'none', '#9be53c') + P('M505 208H555Q540 195 540 175Q530 155 520 175Q520 195 505 208M522 220H538', 'none', '#ffc83d')),
    equipo: lam('Equipo YEAR Tech', [['RL', 'Rafael', 'Lecca', 'Ing. Sistemas', '#2f7a4c'], ['MM', 'Mattias', 'Merma', 'Ing. Química', '#d9663f'], ['AL', 'Andrés', 'López', 'Ing. Sistemas', '#27598a'], ['EL', 'Elizabeth', 'Larrea', 'Ing. Sistemas', '#8a5a33']].map(([i, n, a, r, c], k) => { const x = 95 + k * 150; return C(x, 170, 52, c) + T(x, 182, i, 34, '#fff') + T(x, 262, n, 22) + T(x, 290, a, 22) + T(x, 322, r, 15, '#8a5a33'); }).join(''))
  };

  document.querySelectorAll('.node').forEach(n => {
    const k = n.dataset.scene;
    const actions = n.querySelector('.node-actions')?.outerHTML || '';
    n.innerHTML = (S[k] || '') + actions;
    if (k === 'sistema') {
      n.insertAdjacentHTML('beforeend',
        '<img class="foto" src="./rumu%20alpa%20.jpeg" alt="Vista previa del simulador Rumu Allpa S1–SA11">' +
        '<button type="button" class="abrir" data-open-interactive="true">Abrir simulador</button>');
    }
  });
})();

// Mapa y navegación (recorrido escalonado)
(() => {
  const START = "Rumu Allpa";
  const ORDER = ["Rumu Allpa", "problema", "solucion", "como-funciona", "sistema", "futuro", "equipo"];
  const POS = {
    "Rumu Allpa": [260, 520],
    problema: [780, 340],
    solucion: [1300, 620],
    "como-funciona": [1820, 400],
    sistema: [2340, 680],
    futuro: [2860, 460],
    equipo: [3380, 720]
  };
  const $ = id => document.getElementById(id);
  const viewport = $("viewport"), canvas = $("canvas"), svg = $("connections"), stage = $("interactive-stage"), simRoot = $("simulator-root");
  const nodo = id => document.querySelector(`.node[data-scene="${id}"]`);
  let current = null, isOverview = true, pan = { x: 0, y: 0 }, scale = 1, drag = null;

  svg.innerHTML = "";
  ORDER.forEach((id, i) => {
    const el = nodo(id);
    const [x, y] = POS[id];
    if (!el) return;
    Object.assign(el.style, { left: x + "px", top: y + "px" });
    if (i < ORDER.length - 1) {
      const nextId = ORDER[i + 1];
      const [nx, ny] = POS[nextId];
      svg.insertAdjacentHTML("beforeend",
        `<line class="edge-line" data-target="${nextId}" x1="${x + 200}" y1="${y + 112}" x2="${nx + 200}" y2="${ny + 112}"/>`);
    }
  });

  const apply = () => canvas.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${scale})`;

  function computeFocusScale(overviewMode, vw, vh) {
    if (overviewMode) {
      return Math.min(vw / 3950, (vh - 110) / 1150);
    }
    return Math.min((vw * 0.9) / 400, (vh - 130) / 225);
  }

  function focusScene(id, overviewMode = false) {
    const app = window.Rumu_AllpaApp;
    const coords = POS[id];
    if (!coords) return;
    const [x, y] = coords;
    const vw = viewport.clientWidth, vh = viewport.clientHeight;
    if (current && current !== id) app?.onSceneExit?.(current);
    current = id;
    isOverview = overviewMode;
    scale = computeFocusScale(overviewMode, vw, vh);
    pan = { x: vw / 2 - (x + 200) * scale, y: (vh - 110) / 2 - (y + 112) * scale };
    apply();
    viewport.classList.toggle("has-focus", !overviewMode);
    document.querySelectorAll(".node").forEach(n => {
      const on = !overviewMode && n.dataset.scene === id;
      n.classList.toggle("active", on);
      n.classList.toggle("expanded", on);
    });
    svg.querySelectorAll(".edge-line").forEach(l => l.classList.toggle("active", !overviewMode && l.dataset.target === id));
    if (!overviewMode) app?.onSceneEnter?.(id, nodo(id));
  }

  const overview = () => focusScene(START, true);

  function simulador(open) {
    stage.classList.toggle("open", open);
    stage.setAttribute("aria-hidden", String(!open));
    window.Rumu_AllpaApp?.[open ? "mountSimulator" : "unmountSimulator"]?.(simRoot);
  }

  window.Rumu_AllpaMap = {
    focusScene,
    openSimulator: () => simulador(true),
    closeSimulator: () => simulador(false),
    getNodeSlot: nodo
  };

  document.addEventListener("click", e => {
    if (e.target.closest("[data-open-interactive]")) {
      e.stopPropagation();
      return simulador(true);
    }
    const go = e.target.closest("[data-go]");
    if (go) {
      e.stopPropagation();
      return focusScene(go.dataset.go, false);
    }
    const n = e.target.closest(".node");
    if (!n) return;
    n.dataset.scene === current && !isOverview ? overview() : focusScene(n.dataset.scene, false);
  });

  $("exit-interactive").addEventListener("click", () => simulador(false));
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    stage.classList.contains("open") ? simulador(false) : overview();
  });

  viewport.addEventListener("pointerdown", e => {
    if (e.target.closest(".node, button")) return;
    drag = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    canvas.classList.add("is-dragging");
  });
  window.addEventListener("pointermove", e => {
    if (!drag) return;
    pan = { x: e.clientX - drag.x, y: e.clientY - drag.y };
    apply();
  });
  window.addEventListener("pointerup", () => {
    drag = null;
    canvas.classList.remove("is-dragging");
  });
  window.addEventListener("resize", () => {
    if (current) focusScene(current, isOverview);
  });

  window.Rumu_AllpaApp?.initNodes?.(document.querySelectorAll(".node"));
  overview();
})();
