// copias.mjs · Qué copias quedan después de cada desastre (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// La tabla QUEDA está escrita a mano y se explica en el capítulo 5.
const ESTILOS = `
.cp{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.cp *{ box-sizing:border-box; } .cp p{ margin:0; }
.cp-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .cp-tit{ font:700 18px/1.2 var(--titulo); } .cp-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.cp-idea{ color:var(--sub); max-width:72ch; } .cp code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.cp-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.cp-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .cp-b:hover{ background:var(--suave); } .cp button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.cp-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .cp-b.prim:hover{ background:var(--oscuro); } .cp-b:disabled{ opacity:.35; cursor:default; } .cp-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .cp-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.cp-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .cp-narr{ min-height:7.8em; } }
.cp:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .cp:fullscreen .cp-tit{ font-size:26px; }
.cp-g{ display:grid; gap:6px; } .cp-g > span{ font:600 13px var(--titulo); }
.cp table{ border-collapse:collapse; width:100%; table-layout:fixed; margin:0; font-size:14.5px; } .cp th, .cp td{ border:1px solid var(--fila); padding:9px 6px; text-align:center; line-height:1.25; } .cp thead th{ font:600 12.5px/1.25 var(--titulo); background:var(--tinta); color:#fff; vertical-align:middle; } .cp th:first-child{ text-align:left; width:31%; padding-left:10px; } .cp tbody th{ font:600 14px/1.3 var(--titulo); }
.cp td.vive{ background:var(--verdes); color:var(--verde); font-weight:700; } .cp td.cae{ background:#F3E3E7; color:var(--acento); } .cp td.off{ background:#fff; color:var(--filete); } .cp td.fin{ font:700 14px var(--titulo); border-left:3px solid var(--tinta); } .cp td.fin.si{ background:var(--verde); color:#fff; } .cp td.fin.no{ background:var(--acento); color:#fff; }
@container (max-width:560px){ .cp table{ font-size:13px; } .cp th, .cp td{ padding:8px 2px; } .cp thead th{ font-size:10.5px; } .cp tbody th{ font-size:12.5px; } .cp th:first-child{ padding-left:6px; width:29%; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map();
const SITIOS = [["orde", "Ordenador", "PC"], ["nube", "Nube", "Nube"], ["fijo", "Disco fijo, siempre enchufado", "Disco fijo"], ["suelto", "Disco suelto, que desenchufas", "Disco suelto"], ["fuera", "Disco en otra casa", "Otra casa"]];
// Qué sigue sirviendo después de cada desastre. La nube es una carpeta sincronizada; los discos llevan copias por fechas
export const QUEDA = { "Se rompe el ordenador": ["nube", "fijo", "suelto", "fuera"], "Borras algo sin querer": ["fijo", "suelto", "fuera"], "Te secuestran los archivos": ["suelto", "fuera"], "Un robo o un incendio": ["nube", "fuera"], "Pierdes la cuenta de la nube": ["orde", "fijo", "suelto", "fuera"] };
function render({ model, el }) {
  const T = model.get("titulo") || "", S = MEMO.get(T) || { on: ["orde", "nube"] }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="cp"><div class="cp-cab"><span class="cp-tit"></span><span class="cp-etq"></span></div><p class="cp-idea"></p><div class="cp-g"><span>Además del ordenador, los archivos están en…</span><div class="cp-fila">' + SITIOS.slice(1).map(([k, t]) => '<button type="button" class="cp-b" data-k="' + k + '">' + t + "</button>").join("") + '</div></div><p class="cp-narr" aria-live="polite"></p><table></table></div>';
  const q = s => el.querySelector(s); q(".cp-tit").textContent = T; q(".cp-etq").textContent = model.get("etiqueta") || ""; q(".cp-idea").innerHTML = md(model.get("idea") || "");
  function pinta() {
    const E = Object.entries(QUEDA), n = E.filter(([, v]) => v.some(x => S.on.includes(x))).length, d = S.on.length - 1;
    el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", S.on.includes(b.dataset.k)));
    q("table").innerHTML = "<thead><tr><th>Si pasa esto…</th>" + SITIOS.map(([, , t]) => "<th>" + t + "</th>").join("") + "<th>Al final</th></tr></thead><tbody>" + E.map(([t, v]) => { const r = v.some(x => S.on.includes(x)); return "<tr><th>" + t + "</th>" + SITIOS.map(([k]) => S.on.includes(k) ? (v.includes(k) ? '<td class="vive" aria-label="queda">✓</td>' : '<td class="cae" aria-label="se pierde">✕</td>') : '<td class="off">·</td>').join("") + '<td class="fin ' + (r ? "si" : "no") + '">' + (r ? "Sí" : "No") + "</td></tr>"; }).join("") + "</tbody>";
    q(".cp-narr").innerHTML = md("Aguantas **" + n + " de 5**." + (n === 5 ? (d === 1 ? " Con una sola copia, si está desenchufada y fuera de casa. Pero ¿cada cuánto vas a ir hasta allí?" : d <= 2 ? " Y con solo dos copias, bien elegidas." : " Cuantas más, más tranquilo.") : d === 0 ? " Todo está en un solo sitio." : " Mira qué fila está en rojo: ¿qué copia la arreglaría?"));
  }
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const k = b.dataset.k; S.on = S.on.includes(k) ? S.on.filter(x => x !== k) : [...S.on, k]; pinta(); }); pinta();
}
export default { render };
