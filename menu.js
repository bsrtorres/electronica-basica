// Menú común de la web. Cada página lo carga con <script src="(ruta)/menu.js" defer></script>.
// Para añadir una práctica o una página nueva basta con añadirla aquí.
(function () {
  const BASE = new URL(".", document.currentScript.src);
  const MENU = [
    {t: "Inicio", href: "index.html"},
    {t: "Introducción", items: [
      {t: "Cómo usar las prácticas", href: "index.html#introduccion"},
      {t: "Masa y alimentación en los esquemas", href: "index.html#masa"},
      {t: "Normas de seguridad", href: "index.html#seguridad"},
      {t: "Patillaje de los componentes", href: "index.html#patillaje"},
      {t: "Material para un puesto", href: "index.html#material"},
    ]},
    {t: "Prácticas", items: [
      {t: "Todas las prácticas", href: "index.html#practicas"},
      {h: "Alimentación"},
      {t: "PB1 · Regulador de 5 V con 7805", href: "practicas/pb01.html"},
      {t: "PB2 · Fuente regulable con LM317", href: "practicas/pb02.html"},
      {h: "El transistor"},
      {t: "PB3 · El transistor BC547 como interruptor", href: "practicas/pb03.html"},
      {t: "PB4 · Luz automática con LDR y transistor", href: "practicas/pb04.html"},
      {h: "El relé"},
      {t: "PB5 · El relé por dentro", href: "practicas/pb05.html"},
      {t: "PB6 · Relé gobernado por un transistor", href: "practicas/pb06.html"},
      {t: "PB7 · Relé con autoenclavamiento (marcha y paro)", href: "practicas/pb07.html"},
      {h: "El optoacoplador"},
      {t: "PB8 · El optoacoplador PC817", href: "practicas/pb08.html"},
      {t: "PB9 · Optoacoplador que activa un relé", href: "practicas/pb09.html"},
      {h: "El temporizador 555"},
      {t: "PB10 · 555 astable: LED intermitente", href: "practicas/pb10.html"},
      {t: "PB11 · 555 astable en el osciloscopio", href: "practicas/pb11.html"},
      {t: "PB12 · 555 monoestable: temporizador", href: "practicas/pb12.html"},
      {t: "PB13 · Temporizador de escalera con relé", href: "practicas/pb13.html"},
      {h: "El operacional LM741"},
      {t: "PB14 · LM741 como comparador", href: "practicas/pb14.html"},
      {t: "PB15 · LM741: seguidor y amplificador no inversor", href: "practicas/pb15.html"},
      {h: "El comparador LM393"},
      {t: "PB16 · LM393: detector de oscuridad", href: "practicas/pb16.html"},
      {t: "PB17 · Interruptor crepuscular con LM393 y relé", href: "practicas/pb17.html"},
      {h: "El ESP32"},
      {t: "PB18 · El ESP32 activa un relé", href: "practicas/pb18.html"},
      {t: "PB19 · Telerruptor con pulsador", href: "practicas/pb19.html"},
      {t: "PB20 · Relé controlado desde el móvil por WiFi", href: "practicas/pb20.html"},
    ]},
    {t: "Polarización", items: [
      {t: "Introducción y método", href: "polarizacion/index.html"},
      {h: "Polarización fija"},
      {t: "POL1 · Polarización fija (12 V)", href: "polarizacion/pol01.html"},
      {t: "POL2 · Polarización fija (9 V)", href: "polarizacion/pol02.html"},
      {h: "Fuente de base VBB + RB"},
      {t: "POL3 · VBB = 5 V + RB", href: "polarizacion/pol03.html"},
      {t: "POL4 · VBB = 3 V + RB", href: "polarizacion/pol04.html"},
      {h: "Divisor de tensión"},
      {t: "POL5 · Divisor sin RE (12 V)", href: "polarizacion/pol05.html"},
      {t: "POL6 · Divisor con RE (12 V, 1 mA)", href: "polarizacion/pol06.html"},
      {t: "POL7 · Divisor con RE (9 V, 2 mA)", href: "polarizacion/pol07.html"},
      {t: "POL8 · Divisor con RE (12 V, 5 mA)", href: "polarizacion/pol08.html"},
    ]},
    {t: "Cuaderno PDF", href: "Practicas_Protoboard_Basicas.pdf"},
  ];

  const css = `
  .mnu { position: sticky; top: 0; z-index: 1000; background: #1d1d1f; color: #fff;
         font-family: Calibri, "Segoe UI", Arial, sans-serif; font-size: 18px; line-height: 1.4;
         box-shadow: 0 2px 6px rgba(0,0,0,.2); }
  .mnu * { box-sizing: border-box; }
  .mnu-in { max-width: 1400px; margin: 0 auto; padding: 0 16px; display: flex; align-items: center; gap: 4px; min-height: 52px; flex-wrap: wrap; }
  .mnu-brand { color: #fff; font-weight: bold; text-decoration: none; margin-right: 12px; padding: 8px 0; white-space: nowrap; }
  .mnu-home { color: #0e1f3a; background: #ffc83d; font-weight: bold; text-decoration: none; padding: 4px 12px;
              border-radius: 8px; white-space: nowrap; }
  .mnu-home:hover, .mnu-home:focus-visible { background: #ffd666; outline: 2px solid #fff; outline-offset: 1px; }
  .mnu-sep { color: #9a9aa0; margin: 0 6px; }
  .mnu-toggle { display: none; margin-left: auto; font: inherit; color: #fff; background: transparent;
                border: 2px solid #fff; border-radius: 8px; padding: 4px 12px; cursor: pointer; }
  .mnu-list { display: flex; gap: 4px; list-style: none; margin: 0; padding: 0; flex-wrap: wrap; }
  .mnu-list > li { position: relative; }
  .mnu-top { display: block; font: inherit; color: #fff; background: transparent; border: 0; border-radius: 8px;
             padding: 8px 12px; cursor: pointer; text-decoration: none; white-space: nowrap; }
  .mnu-top:hover, .mnu-top:focus-visible, .mnu-top[aria-expanded="true"] { background: #3a3a3f; outline: none; }
  .mnu-top.cur { box-shadow: inset 0 -3px 0 #ffb27a; }
  .mnu-top .car { display: inline-block; margin-left: 6px; font-size: 12px; transition: transform .15s; }
  .mnu-top[aria-expanded="true"] .car { transform: rotate(180deg); }
  .mnu-drop { display: none; position: absolute; left: 0; top: calc(100% + 4px); min-width: 380px; max-width: 92vw;
              max-height: 75vh; overflow-y: auto; background: #fff; color: #1d1d1f; border-radius: 10px;
              box-shadow: 0 6px 24px rgba(0,0,0,.25); padding: 6px; list-style: none; margin: 0; }
  .mnu-drop.open { display: block; }
  .mnu-drop a { display: block; color: #1d1d1f; text-decoration: none; padding: 7px 10px; border-radius: 6px; }
  .mnu-drop a:hover, .mnu-drop a:focus-visible { background: #f1ece3; color: #b4471a; outline: none; }
  .mnu-drop a.cur { font-weight: bold; color: #b4471a; }
  .mnu-drop .mnu-h { font-size: 14px; font-weight: bold; color: #5d5d63; padding: 8px 10px 2px; text-transform: uppercase; letter-spacing: .05em; }
  @media (max-width: 760px) {
    .mnu-toggle { display: block; }
    .mnu-list { display: none; flex-direction: column; width: 100%; padding: 0 0 10px; }
    .mnu.open .mnu-list { display: flex; }
    .mnu-top { width: 100%; text-align: left; }
    .mnu-drop { position: static; min-width: 0; max-width: none; max-height: none; box-shadow: none; margin: 2px 0 6px; }
  }
  @media print { .mnu { display: none; } }`;

  const here = location.href.split("#")[0].split("?")[0];
  const abs = h => new URL(h, BASE).href;
  const isCur = h => !h.includes("#") && (abs(h) === here || (h === "index.html" && here === BASE.href));
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  // Botón para volver a la web principal (Taller de Electricidad y Electrónica)
  const TALLER = "https://bsrtorres.github.io/esquemas-electricidad/";
  let html = `<div class="mnu-in"><a class="mnu-home" href="${TALLER}" title="Volver al Taller de Electricidad y Electrónica">⚡ Taller</a>`
    + `<span class="mnu-sep" aria-hidden="true">›</span><a class="mnu-brand" href="${abs("index.html")}">Electrónica básica</a>`
    + `<button class="mnu-toggle" aria-expanded="false" aria-controls="mnu-list">Menú</button><ul class="mnu-list" id="mnu-list">`;
  MENU.forEach((g, i) => {
    if (g.href) {
      html += `<li><a class="mnu-top ${isCur(g.href) ? "cur" : ""}" href="${abs(g.href)}" ${isCur(g.href) ? 'aria-current="page"' : ""}>${esc(g.t)}</a></li>`;
      return;
    }
    const cur = g.items.some(it => it.href && isCur(it.href));
    html += `<li><button class="mnu-top ${cur ? "cur" : ""}" aria-expanded="false" aria-controls="mnu-d${i}">${esc(g.t)}<span class="car" aria-hidden="true">▼</span></button>`
      + `<ul class="mnu-drop" id="mnu-d${i}">`
      + g.items.map(it => it.h ? `<li class="mnu-h">${esc(it.h)}</li>`
        : `<li><a href="${abs(it.href)}" class="${isCur(it.href) ? "cur" : ""}" ${isCur(it.href) ? 'aria-current="page"' : ""}>${esc(it.t)}</a></li>`).join("")
      + `</ul></li>`;
  });
  html += `</ul></div>`;

  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);
  const nav = document.createElement("nav"); nav.className = "mnu"; nav.setAttribute("aria-label", "Menú principal");
  nav.innerHTML = html;
  document.body.prepend(nav);

  const closeAll = except => nav.querySelectorAll(".mnu-drop.open").forEach(d => {
    if (d === except) return;
    d.classList.remove("open"); nav.querySelector(`[aria-controls="${d.id}"]`).setAttribute("aria-expanded", "false");
  });
  nav.querySelectorAll("button.mnu-top").forEach(b => b.addEventListener("click", () => {
    const d = document.getElementById(b.getAttribute("aria-controls"));
    const open = !d.classList.contains("open");
    closeAll(d); d.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
  }));
  nav.querySelectorAll(".mnu-drop a").forEach(a => a.addEventListener("click", () => closeAll()));
  const tg = nav.querySelector(".mnu-toggle");
  tg.addEventListener("click", () => { const o = nav.classList.toggle("open"); tg.setAttribute("aria-expanded", o); });
  document.addEventListener("click", e => { if (!nav.contains(e.target)) closeAll(); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const open = nav.querySelector(".mnu-drop.open");
    if (open) { closeAll(); nav.querySelector(`[aria-controls="${open.id}"]`).focus(); }
  });
})();
