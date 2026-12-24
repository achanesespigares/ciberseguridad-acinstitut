// cola.mjs · La cola de quien adivina una contraseña (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// No prueba nada: enseña en qué puesto está cada clave de ejemplo (datos/cola.json, lo cuenta herramientas/cola.py). A propósito, no deja escribir la tuya.
// Directiva, orden a orden: {"titulo","etiqueta","idea","notas":[al empezar, una por clave…],"predice":{"4":{"pregunta":…,"opciones":[…],"bien":1}}}
// Con "modo":"puertas" se elige dónde prueba y cuánto tiempo tiene; notas: una por puerta.
const ESTILOS = `
.co{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.co *{ box-sizing:border-box; } .co p{ margin:0; }
.co-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .co-tit{ font:700 18px/1.2 var(--titulo); } .co-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.co-idea{ color:var(--sub); max-width:72ch; } .co code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.co-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.co-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .co-b:hover{ background:var(--suave); } .co button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.co-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .co-b.prim:hover{ background:var(--oscuro); } .co-b:disabled{ opacity:.35; cursor:default; } .co-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .co-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.co-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .co-narr{ min-height:7.8em; } }
.co:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .co:fullscreen .co-tit{ font-size:26px; }
.co-ley{ display:grid; grid-template-columns:var(--t); font:600 12.5px/1.25 var(--titulo); } .co-ley span{ padding:6px 8px; border-left:2px solid var(--tinta); } 
@container (max-width:560px){ .co-ley{ font-size:11.5px; } .co-ley span{ padding:6px 2px 6px 6px; } }
.co-tab{ border:2px solid var(--tinta); display:flex; flex-direction:column; } .co-r{ padding:11px 12px 12px; transition:opacity .4s, background .3s; } .co-r + .co-r{ border-top:1px solid var(--fila); } .co-r.no{ opacity:0; }
.co-n{ display:flex; justify-content:space-between; gap:4px 14px; flex-wrap:wrap; align-items:baseline; } .co-n b{ font:600 15px/1.4 var(--mono); overflow-wrap:anywhere; } .co-n span{ font:600 13.5px/1.4 var(--titulo); color:var(--sub); } .co-n i{ font-style:normal; }
.co-via{ position:relative; height:18px; margin-top:7px; background:linear-gradient(90deg,#E6D3D8 0 var(--a),#EFE4E6 var(--a) var(--b),var(--fondo) var(--b)); } .co-lleno{ position:absolute; inset:0 auto 0 0; width:0; background:var(--acento); transition:width .8s cubic-bezier(.3,.8,.3,1); } .co-marca{ position:absolute; top:-4px; bottom:-4px; width:5px; margin-left:-2px; background:var(--tinta); border-radius:2px; }
.co-r.cae{ background:var(--suave); } .co-r.cae .co-n b{ text-decoration:line-through; text-decoration-color:var(--acento); text-decoration-thickness:2px; } .co-r.cae .co-n i{ color:var(--acento); } .co-r.viva .co-n i{ color:var(--verde); }
.co-eje{ position:relative; height:34px; margin:0 14px; font:500 12px/1.2 var(--texto); color:var(--banda); } .co-eje span{ position:absolute; transform:translateX(-50%); text-align:center; top:2px; } .co-eje span::before{ content:""; display:block; width:1px; height:6px; background:var(--banda); margin:0 auto 2px; } .co-eje span:first-child{ transform:none; text-align:left; } .co-eje span:first-child::before{ margin-left:0; } @container (max-width:560px){ .co-eje .med{ display:none; } }
.co-g{ display:grid; gap:6px; } .co-g > span{ font:600 13px var(--titulo); }
.co-op{ display:flex; gap:8px; flex-wrap:wrap; margin-top:9px; } .co-op .co-b{ font-family:var(--mono); }
.co:fullscreen .co-n b{ font-size:21px; } .co:fullscreen .co-n span{ font-size:18px; }
@media (prefers-reduced-motion:reduce){ .co *{ transition:none !important; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), MAX = 24;                       // la escala llega a 10^24 intentos
const lg = n => Math.log10(Number(n)), pc = l => Math.max(0, Math.min(100, l / MAX * 100));
const es = (x, d = 0) => x.toLocaleString("es-ES", { maximumFractionDigits: d, useGrouping: "always" });
const DE = [[1e18, "trillón", "trillones"], [1e12, "billón", "billones"], [1e6, "millón", "millones"]];
function num(n) { n = Number(n); for (const [v, a, b] of DE) if (n >= v) { const x = n / v; return es(x, x < 10 ? 1 : 0) + " " + (es(x, x < 10 ? 1 : 0) === "1" ? a : b); } return es(n); }
const U = [[60, 1, "segundo", "segundos"], [3600, 60, "minuto", "minutos"], [86400, 3600, "hora", "horas"], [31557600, 86400, "día", "días"], [1e999, 31557600, "año", "años"]];
function dura(s) { if (s < 1) return "menos de un segundo"; for (const [t, u, a, b] of U) if (s < t) { const n = s / u; if (n >= 1e6) return num(Number(n.toPrecision(2))) + " de " + b; const r = n >= 1000 ? Math.round(n / 100) * 100 : n < 10 ? Math.round(n * 10) / 10 : Math.round(n); return es(r, 1) + " " + (r === 1 ? a : b); } }
const TIEMPOS = [["Un segundo", 1], ["Un día", 86400], ["Un año", 31557600], ["Cien años", 3155760000]];

function monta(D, C, el) {
  const R = D.ritmo, puertas = C.modo === "puertas", K = D.claves, [a, b] = D.tramos.map(x => pc(lg(x)));
  const PU = [["En la web", null], ["En su casa, guardada deprisa", R.rapida * R.nucleos], ["En su casa, guardada despacio", R.lenta * R.nucleos]];
  const clave = JSON.stringify([C.titulo, C.modo]), S = MEMO.get(clave) || { k: 0, p: 0, t: 2, pred: false, dicho: {} }; MEMO.set(clave, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="co"><div class="co-cab"><span class="co-tit"></span><span class="co-etq"></span></div><p class="co-idea"></p>' +
    (puertas ? '<div class="co-g"><span>¿Dónde prueba?</span><div class="co-fila" data-g="p">' + PU.map((x, i) => '<button type="button" class="co-b" data-i="' + i + '">' + x[0] + "</button>").join("") + '</div></div><div class="co-g"><span>¿Cuánto tiempo tiene?</span><div class="co-fila" data-g="t">' + TIEMPOS.map((x, i) => '<button type="button" class="co-b" data-i="' + i + '">' + x[0] + "</button>").join("") + "</div></div>"
      : '<div class="co-fila"><button type="button" class="co-b co-atras" aria-label="Paso anterior">◀</button><button type="button" class="co-b prim co-sigue">Paso ▶</button>' + (C.predice ? '<button type="button" class="co-b co-pred" title="Antes de ver qué pasa, dilo tú">Predicción</button>' : "") + '<button type="button" class="co-b co-proy" title="Pantalla completa, para clase">Proyectar</button><span class="co-cuenta"></span></div>') +
    '<div class="co-narr" aria-live="polite"></div><div><div class="co-ley" style="--t:' + a + "fr " + (b - a) + "fr " + (100 - b) + 'fr;margin:0 14px"><span>De lista</span><span>Con retoques</span><span>Todo lo demás</span></div><div class="co-tab" style="--a:' + a + "%;--b:" + b + '%">' +
    K.map(c => '<div class="co-r"><div class="co-n"><b>' + esc(c.clave) + '</b><span></span></div><div class="co-via"><div class="co-lleno"></div><div class="co-marca" style="left:' + pc(lg(c.puesto)) + '%"></div></div></div>').join("") +
    '</div><div class="co-eje">' + [[0, "1"], [6, "un millón"], [12, "un billón"], [18, "un trillón"], [3, "mil", 1], [9, "mil millones", 1], [15, "mil billones", 1], [21, "mil trillones", 1]].map(([l, t, m]) => '<span' + (m ? ' class="med"' : "") + ' style="left:' + pc(l) + '%">' + t + "</span>").join("") + "</div></div></div>";
  const q = s => el.querySelector(s), filas = [...el.querySelectorAll(".co-r")];
  q(".co-tit").textContent = C.titulo || ""; q(".co-etq").textContent = C.etiqueta || ""; q(".co-idea").innerHTML = md(C.idea || "");
  function pinta() {
    if (puertas) {
      const [, v] = PU[S.p], seg = TIEMPOS[S.t][1], hasta = v === null ? R.limite : v * seg; let vivas = 0;
      el.querySelectorAll("[data-g=p] button").forEach((x, i) => x.setAttribute("aria-pressed", i === S.p)); el.querySelectorAll("[data-g=t] button").forEach((x, i) => { x.setAttribute("aria-pressed", v !== null && i === S.t); x.disabled = v === null; });
      K.forEach((c, i) => { const cae = Number(c.puesto) <= hasta; vivas += !cae; filas[i].className = "co-r " + (cae ? "cae" : "viva"); filas[i].querySelector(".co-lleno").style.width = pc(Math.min(lg(hasta), lg(c.puesto)) || .15) + "%";
        filas[i].querySelector("span").innerHTML = "<i>" + (v === null ? (cae ? "Cae" : "Aguanta") : (cae ? "Cae: " : "Aguanta: ") + dura(Number(c.puesto) / v)) + "</i>"; });
      q(".co-narr").innerHTML = md(C.notas[S.p]) + (v === null ? "" : " <b>" + num(hasta) + "</b> intentos en este tiempo: " + (vivas === 0 ? "no aguanta ninguna." : vivas === 1 ? "aguanta una." : "aguantan " + ["", "", "dos", "tres", "cuatro", "las cinco"][vivas] + "."));
      return;
    }
    const P = S.pred && C.predice && C.predice[S.k], pend = P && S.dicho[S.k] === undefined;
    filas.forEach((f, i) => { const ve = i < S.k && !(pend && i === S.k - 1), c = K[i]; f.classList.toggle("no", !ve); f.querySelector(".co-lleno").style.width = ve ? pc(lg(c.puesto)) + "%" : 0; f.querySelector("span").textContent = "puesto " + num(c.puesto); });
    q(".co-narr").innerHTML = pend ? md(P.pregunta) + '<div class="co-op">' + P.opciones.map((o, i) => '<button type="button" class="co-b" data-o="' + i + '">' + esc(o) + "</button>").join("") + "</div>"
      : (P ? "<b>" + (S.dicho[S.k] === P.bien ? "Eso es." : "No, y le pasa a casi todo el mundo.") + "</b> " : "") + md(C.notas[S.k]);
    q(".co-narr").querySelectorAll("[data-o]").forEach(x => x.onclick = () => { S.dicho[S.k] = +x.dataset.o; pinta(); q(".co-sigue").disabled || q(".co-sigue").focus({ preventScroll: true }); });
    q(".co-cuenta").textContent = S.k + " de " + K.length; q(".co-atras").disabled = S.k === 0; q(".co-sigue").disabled = S.k === K.length || !!pend; if (C.predice) q(".co-pred").setAttribute("aria-pressed", S.pred);
  }
  if (puertas) el.querySelectorAll("[data-g]").forEach(g => g.querySelectorAll("button").forEach((x, i) => x.onclick = () => { S[g.dataset.g] = i; pinta(); }));
  else {
    q(".co-sigue").onclick = () => { S.k++; pinta(); }; q(".co-atras").onclick = () => { S.k--; pinta(); };
    if (C.predice) q(".co-pred").onclick = () => { S.pred = !S.pred; S.dicho = {}; if (S.pred) S.k = 0; pinta(); };
    q(".co-proy").onclick = () => document.fullscreenElement ? document.exitFullscreen() : q(".co").requestFullscreen && q(".co").requestFullscreen().catch(() => {});
  }
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea", "notas", "predice", "modo"].map(n => [n, model.get(n)])), A = "datos/cola.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
