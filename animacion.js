/* RUMU ALLPA: animación "Cómo funciona" (historia en 6 pasos). */
(function () {
  const PASOS = [
    ["Sol", "El sol carga la batería del equipo en el campo."],
    ["Medir", "La tierra está seca: los sensores lo detectan."],
    ["Enviar", "El dato viaja por radio LoRa, sin internet."],
    ["Avisar", "En casa, la pantalla y el foco rojo avisan: ¡regar!"],
    ["Regar", "El agricultor riega y el foco cambia a verde."],
    ["pH", "Cada 2 a 4 semanas se mide el pH con una muestra."]
  ];
  const LCD = [["RUMU ALLPA", "Listo"], ["RUMU ALLPA", "Esperando..."], ["RECIBIENDO", "Area 2 ..."],
    ["AREA 2: REGAR", "Humedad 25%"], ["AREA 2: BIEN", "Humedad 62%"], ["AREA 2: pH 5.2", "Sirve p/ yuca"]];
  let reloj, caja;

  const CSS = `
  .node:not(.active)>.qs{display:none}
  .node.active:has(>.qs){width:640px;margin:-170px 0 0 -140px;z-index:5}
  .node.active:has(>.qs) .node-img{display:none}
  .qs{cursor:default}.qs svg{display:block;width:100%;border-radius:12px;font:700 12px system-ui,sans-serif}
  .qs p{margin:8px 0;min-height:2.6em;text-align:center;color:#eef5ec;font-weight:600}
  .qs nav{display:flex;gap:4px;justify-content:center}.qs nav button{padding:6px 10px;font-size:.8rem;background:#2b1c12;border-color:#875532}
  .qs nav button[aria-current=true]{background:#45b36b;color:#08150e}
  .qs g,.qs .t{transition:opacity .5s,transform .8s}
  .e{opacity:0}
  [data-p="0"] .e0,[data-p="1"] .e1,[data-p="2"] .e2,[data-p="4"] .e4,[data-p="5"] .e5{opacity:1}
  .flujo{stroke-dasharray:8 8;animation:flu .6s linear infinite}
  .anillo{transform-box:fill-box;transform-origin:center;animation:anillo 1.4s ease-out infinite}
  .dato{animation:viaja 1.6s ease-in infinite}.d2{animation-delay:.5s}.d3{animation-delay:1s}
  .gota{animation:cae .9s linear infinite}.flota{animation:flota 2s ease-in-out infinite}
  .luz{fill:#7b8a80}[data-p="3"] .luz{fill:#ff4b3e;animation:late .6s infinite}[data-p="4"] .luz{fill:#4ee07f}
  .suelo{fill:#b98a5a;transition:fill 1.5s}[data-p="0"] .suelo,[data-p="4"] .suelo,[data-p="5"] .suelo{fill:#6b4226}
  .hoja{transform-box:fill-box;transform-origin:50% 100%;transition:transform 1.2s}
  [data-p="1"] .hoja,[data-p="2"] .hoja,[data-p="3"] .hoja{transform:scale(.82) rotate(9deg)}
  [data-p="5"] .sonda{animation:baja 1.2s ease-out both}
  @keyframes flu{to{stroke-dashoffset:-16}}
  @keyframes anillo{from{transform:scale(.3);opacity:1}to{transform:scale(1.8);opacity:0}}
  @keyframes viaja{from{transform:translate(0,0)}50%{transform:translate(120px,-55px)}to{transform:translate(245px,0)}}
  @keyframes cae{from{transform:translateY(-15px)}to{transform:translateY(40px);opacity:0}}
  @keyframes flota{50%{transform:translateY(-5px)}}
  @keyframes late{50%{opacity:.3}}
  @keyframes baja{from{transform:translateY(-45px)}}
  @media (prefers-reduced-motion:reduce){.qs *{animation:none!important;transition:none!important}}`;

  const globo = (x, y, texto) => `<g class="flota"><rect x="${x}" y="${y}" width="86" height="24" rx="12" fill="#fff"/>
    <text x="${x + 43}" y="${y + 16}" text-anchor="middle" fill="#153322">${texto}</text></g>`;
  const planta = x => `<path d="M${x} 262v-55" stroke="#7a4b2b" stroke-width="5"/>
    <path class="hoja" d="M${x} 212l-30-10 27 1-18-27 22 24 1-32 6 31 18-24-11 29 25-2z" fill="#3fae5a"/>`;

  const SVG = `<svg viewBox="0 0 640 360" role="img" aria-label="Cómo funciona Rumu Allpa">
    <rect width="640" height="360" fill="#cdebf2"/>
    <path d="M0 215q60-70 120-20t130-15 140 10 120-30 130 20v90H0z" fill="#2f7a4c"/>
    <rect class="suelo" y="260" width="640" height="100"/><rect y="258" width="640" height="7" fill="#45b36b"/>
    <circle cx="52" cy="50" r="24" fill="#ffc83d"/>
    <g class="e e0"><circle class="anillo" cx="52" cy="50" r="32" fill="none" stroke="#ffc83d" stroke-width="4"/>
      <path class="flujo" d="M75 62L140 90" stroke="#f29b1d" stroke-width="4"/>${globo(70, 135, "Batería ⚡")}</g>
    ${planta(55)}${planta(275)}
    <path d="M165 262V100" stroke="#3b3028" stroke-width="7"/><path d="M132 90l66-22 8 24-66 22z" fill="#27598a" stroke="#fff"/>
    <rect x="140" y="160" width="52" height="44" rx="7" fill="#fff" stroke="#3b3028" stroke-width="2"/>
    <text x="166" y="180" text-anchor="middle">ESP32</text><text x="166" y="196" text-anchor="middle">LoRa</text>
    <rect x="208" y="145" width="20" height="30" rx="4" fill="#fff" stroke="#3b3028"/>
    <path d="M192 170l16-10M148 204q-40 30-38 62M184 204q35 30 36 80" stroke="#222" stroke-width="2.5" fill="none"/>
    <path d="M102 264h17v48l-8.500 11-8.500-11z" fill="#161616"/><rect x="214" y="282" width="12" height="36" rx="5" fill="#d8dee2"/>
    <g fill="#fff" text-anchor="middle"><text x="111" y="345">Humedad</text><text x="220" y="345">Temperatura</text></g>
    <g class="e e1"><g fill="none" stroke="#ffdf5c" stroke-width="3"><circle class="anillo" cx="111" cy="295" r="22"/>
      <circle class="anillo" cx="220" cy="300" r="22"/><circle class="anillo" cx="218" cy="160" r="22"/></g>
      ${globo(20, 290, "Suelo 25%")}${globo(238, 290, "Tierra 26°C")}${globo(215, 108, "Aire 30°C")}</g>
    <g class="e e2" fill="#ff8a2a"><path class="flujo" d="M195 180Q315 80 440 180" fill="none" stroke="#e8772e" stroke-width="3"/>
      <circle class="dato" cx="195" cy="180" r="8"/><circle class="dato d2" cx="195" cy="180" r="8"/><circle class="dato d3" cx="195" cy="180" r="8"/></g>
    <path d="M420 135l100-65 100 65z" fill="#a8482f"/><rect x="435" y="135" width="170" height="127" fill="#fff3dd"/>
    <rect x="452" y="150" width="136" height="56" rx="6" fill="#10301f" stroke="#3b3028" stroke-width="4"/>
    <g fill="#b9ff7a" style="font-family:monospace"><text class="l1" x="462" y="173">RUMU ALLPA</text><text class="l2" x="462" y="192">Listo</text></g>
    <circle class="luz" cx="520" cy="232" r="12"/>
    <g class="e e4" fill="#2f8fe0"><path d="M62 214l42-20 14 16-30 18z" fill="#875532"/>
      <circle class="gota" cx="106" cy="222" r="4"/><circle class="gota d2" cx="118" cy="228" r="4"/><circle class="gota d3" cx="96" cy="232" r="4"/>
      ${globo(20, 290, "Suelo 62%")}</g>
    <g class="e e5"><path d="M470 285h54l-7 60h-40z" fill="#fff" stroke="#3b3028" stroke-width="2"/>
      <path d="M476 312h42l-4 29h-34z" fill="#9b7653"/><g class="sonda"><rect x="492" y="262" width="10" height="70" rx="4" fill="#333"/></g>
      ${globo(535, 295, "pH 5.2")}</g>
    <text x="632" y="354" text-anchor="end" fill="#fff" font-size="10">Datos de ejemplo</text></svg>`;

  function ir(n) {
    caja.dataset.p = n;
    caja.querySelector(".l1").textContent = LCD[n][0];
    caja.querySelector(".l2").textContent = LCD[n][1];
    caja.querySelector("p").textContent = `${n + 1}. ${PASOS[n][1]}`;
    caja.querySelectorAll("[data-paso]").forEach((b, i) => b.setAttribute("aria-current", i === n));
  }
  function reproducir(si) {
    clearInterval(reloj);
    reloj = si ? setInterval(() => ir((Number(caja.dataset.p) + 1) % PASOS.length), 4000) : null;
    caja.querySelector("[data-play]").textContent = si ? "Pausa" : "Seguir";
  }

  window.Rumu_AllpaApp = Object.assign(window.Rumu_AllpaApp || {}, {
    initNodes(nodes) {
      const nodo = Array.from(nodes).find(n => n.dataset.scene === "como-funciona");
      if (!nodo) return;
      const estilo = document.createElement("style");
      estilo.textContent = CSS;
      document.head.appendChild(estilo);
      caja = document.createElement("div");
      caja.className = "qs";
      caja.innerHTML = SVG + "<p></p><nav>" + PASOS.map((p, i) =>
        `<button type="button" data-paso="${i}">${p[0]}</button>`).join("") +
        '<button type="button" data-play></button></nav>';
      caja.addEventListener("click", e => {
        e.stopPropagation();
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.paso) { reproducir(false); ir(Number(b.dataset.paso)); }
        else reproducir(!reloj);
      });
      nodo.appendChild(caja);
      ir(0);
      reproducir(false);
    },
    onSceneEnter(sceneId) {
      if (sceneId !== "como-funciona" || !caja) return;
      ir(0);
      reproducir(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    },
    onSceneExit(sceneId) {
      if (sceneId === "como-funciona" && caja) reproducir(false);
    }
  });
})();
