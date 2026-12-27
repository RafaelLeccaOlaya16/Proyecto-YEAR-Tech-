/* Animación del hardware de Qullasuyu.
   Uso: <div data-anim="sistema"> (o "campo", "central", "ph") dentro del mapa.
   No toca .node-header ni .node-body. */
(function () {
  const VISTAS = {
    sistema: "0 0 600 300",
    campo: "0 20 260 280",
    central: "370 45 230 180",
    ph: "385 195 215 105"
  };
  const PASOS = {
    sistema: ["Los sensores miden", "El dato viaja por radio (LoRa)", "La pantalla avisa en la casa"],
    campo: ["El panel carga la batería", "Los sensores miden la tierra y el aire", "El ESP32 envía el dato"],
    central: ["La central espera", "Llega el dato", "El foco rojo avisa: hay que regar"],
    ph: ["Mezcla tierra con agua destilada", "Deja reposar 30 minutos", "Mide con la sonda"]
  };
  // qué animación sale en cada nodo del mapa (data-scene)
  const NODOS = { sistema: "campo", "como-funciona": "sistema" };
  const timers = new Map();

  const CSS = `
  .node:not(.active)>.qs-anim{display:none}
  .node.active:has(>.qs-anim){width:560px;margin:-120px 0 0 -120px;z-index:5}
  .qs-anim svg{max-height:270px}
  .qs-anim{--tinta:#22352a;--fondo:#eef3e6;margin:.5rem 0;background:var(--fondo);border-radius:12px;color:var(--tinta)}
  .qs-anim svg{display:block;width:100%;height:auto;font:11px system-ui,sans-serif;fill:var(--tinta)}
  .qs-anim p{margin:0;padding:.5rem .75rem;text-align:center;font-weight:600;color:var(--tinta)}
  .qs-s,.qs-pkt,.qs-led,.qs-onda,.qs-sol,.qs-agua{transition:opacity .4s,transform 1.6s ease-in-out}
  .qs-pkt{opacity:0}.qs-led{opacity:.2}
  .qs-on[data-v=sistema][data-p="0"] .qs-s,.qs-on[data-v=campo][data-p="1"] .qs-s{animation:qs-lat .8s infinite}
  .qs-on[data-v=sistema][data-p="1"] .qs-pkt,.qs-on[data-v=campo][data-p="2"] .qs-pkt,
  .qs-on[data-v=central][data-p="1"] .qs-pkt{opacity:1;animation:qs-viaje 2.4s linear both}
  .qs-on[data-v=sistema][data-p="2"] .qs-led,.qs-on[data-v=central][data-p="2"] .qs-led{opacity:1;animation:qs-lat .8s infinite}
  .qs-on[data-v=campo][data-p="0"] .qs-sol{animation:qs-lat 1s infinite}
  .qs-on[data-v=ph][data-p="0"] .qs-agua{animation:qs-gira .6s infinite alternate}
  .qs-sonda{transform:translateY(-22px);transition:transform 1s}
  [data-v=ph][data-p="2"] .qs-sonda{transform:none}
  @keyframes qs-lat{50%{opacity:.35}}
  @keyframes qs-viaje{from{transform:translate(0,0)}to{transform:translate(300px,0)}}
  @keyframes qs-gira{from{transform:translateX(-3px)}to{transform:translateX(3px)}}
  @media (prefers-reduced-motion:reduce){.qs-anim *{animation:none!important;transition:none!important}}`;

  const SVG = `
  <svg role="img" aria-label="Sensores en el campo envían datos a una pantalla en la casa">
    <rect x="-200" y="220" width="1000" height="80" fill="#c99a6b"/>
    <circle class="qs-sol" cx="35" cy="50" r="17" fill="#f2b632"/>
    <!-- punto de campo -->
    <path d="M115 220V80" stroke="#22352a" stroke-width="5"/>
    <path d="M88 62l55-12 6 24-55 12z" fill="#2f5d8a"/><text x="92" y="42">Panel solar</text>
    <rect x="92" y="120" width="48" height="42" rx="5" fill="#f7f7f2" stroke="#22352a"/>
    <text x="101" y="139">ESP32</text><text x="103" y="153">LoRa</text>
    <rect class="qs-s" x="150" y="100" width="18" height="28" rx="3" fill="#fff" stroke="#22352a"/>
    <text x="145" y="94">DHT22 (aire)</text>
    <path d="M100 162C90 200 55 190 55 225M132 162c5 35 55 30 55 70" fill="none" stroke="#22352a" stroke-width="2"/>
    <path class="qs-s" d="M47 222h16v45l-8 10-8-10z" fill="#222"/><text x="14" y="291">Humedad del suelo</text>
    <rect class="qs-s" x="182" y="232" width="10" height="34" rx="4" fill="#cfd4d8" stroke="#555"/>
    <text x="157" y="281">DS18B20</text>
    <!-- planta de yuca -->
    <path d="M225 220V150M225 180l-20-20M225 165l20-22" stroke="#7a4b2b" stroke-width="4" fill="none"/>
    <path d="M225 150l-25-12 24 3-8-27 15 25 14-22-9 27 25 2z" fill="#3f8f4e"/>
    <!-- radio -->
    <path d="M145 140H445" stroke="#22352a" stroke-dasharray="3 9" opacity=".4"/>
    <circle class="qs-pkt" cx="145" cy="140" r="8" fill="#e8772e"/>
    <!-- casa y central -->
    <path d="M405 110l90-55 90 55z" fill="#a8482f"/>
    <rect x="420" y="110" width="150" height="110" fill="#fff8ea"/>
    <rect x="438" y="122" width="114" height="54" rx="4" fill="#173d2b"/>
    <g fill="#c8f27a" style="font-family:monospace"><text x="445" y="138" fill="#c8f27a">AREA 2: REGAR</text>
      <text x="445" y="153" fill="#c8f27a">Suelo 25% 26C</text><text x="445" y="168" fill="#c8f27a">Aire 30C 80%</text></g>
    <circle class="qs-led" cx="455" cy="192" r="7" fill="#d93025"/>
    <circle cx="478" cy="192" r="7" fill="#2e9e4f" opacity=".3"/>
    <text x="495" y="196">Central</text>
    <!-- pH -->
    <path d="M430 240h44l-5 48h-34z" fill="#fff" stroke="#22352a"/>
    <path class="qs-agua" d="M436 258h32l-3 27h-26z" fill="#9b7653"/>
    <g class="qs-sonda"><rect x="448" y="226" width="8" height="48" rx="3" fill="#333"/></g>
    <text x="482" y="258">Sonda de pH</text><text x="482" y="274">pH 5.2 (ejemplo)</text>
  </svg>`;

  function tipoDe(sceneId, el) {
    const t = el && el.dataset.anim;
    if (t) return VISTAS[t] ? t : "sistema";
    return NODOS[sceneId];
  }

  function montar(el, tipo) {
    let caja = el.querySelector(":scope > .qs-anim");
    if (caja) return caja;
    caja = document.createElement("div");
    caja.className = "qs-anim";
    caja.dataset.v = tipo;
    caja.innerHTML = SVG + '<p aria-live="off"></p>';
    caja.querySelector("svg").setAttribute("viewBox", VISTAS[tipo]);
    caja.querySelector("p").textContent = PASOS[tipo][0];
    el.appendChild(caja);
    return caja;
  }

  function parar(sceneId) {
    const t = timers.get(sceneId);
    if (!t) return;
    clearInterval(t.reloj);
    t.caja.classList.remove("qs-on");
    timers.delete(sceneId);
  }

  window.QullasuyuApp = Object.assign(window.QullasuyuApp || {}, {
    initNodes(nodes) {
      if (!document.getElementById("qs-css")) {
        const s = document.createElement("style");
        s.id = "qs-css";
        s.textContent = CSS;
        document.head.appendChild(s);
      }
      const lista = nodes.length !== undefined ? Array.from(nodes) : Object.values(nodes);
      lista.forEach(el => {
        if (el && el.dataset && el.dataset.anim) montar(el, tipoDe("", el));
      });
    },

    onSceneEnter(sceneId, nodeEl) {
      const tipo = tipoDe(sceneId, nodeEl);
      if (!nodeEl || !tipo) return;
      parar(sceneId);
      const caja = montar(nodeEl, tipo);
      let paso = 0;
      const mostrar = () => {
        caja.dataset.p = paso;
        caja.querySelector("p").textContent = PASOS[caja.dataset.v][paso];
        paso = (paso + 1) % 3;
      };
      caja.classList.add("qs-on");
      mostrar();
      timers.set(sceneId, { caja, reloj: setInterval(mostrar, 2500) });
    },

    onSceneExit(sceneId) {
      parar(sceneId);
    }
  });
})();
