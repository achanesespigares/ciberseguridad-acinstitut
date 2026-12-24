// pieza.mjs · Tres listas de piezas y tres días distintos (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que pasó al ejecutar los programas del libro: datos/agujeros.json (herramientas/agujeros.py).
const ESTILOS = `
.pz{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pz *{ box-sizing:border-box; } .pz p{ margin:0; }
.pz-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pz-tit{ font:700 18px/1.2 var(--titulo); } .pz-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pz-idea{ color:var(--sub); max-width:72ch; } .pz code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.pz-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.pz-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .pz-b:hover{ background:var(--suave); } .pz button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pz-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .pz-b.prim:hover{ background:var(--oscuro); } .pz-b:disabled{ opacity:.35; cursor:default; } .pz-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pz-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.pz-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .pz-narr{ min-height:7.8em; } }
.pz:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .pz:fullscreen .pz-tit{ font-size:26px; }
.pz table{ border-collapse:collapse; width:100%; table-layout:fixed; margin:0; } .pz th, .pz td{ border:1px solid var(--fila); padding:0; text-align:center; } .pz thead th, .pz tbody th{ padding:9px 6px; font:600 13px/1.3 var(--titulo); } .pz thead th{ background:var(--tinta); color:#fff; } .pz th:first-child{ text-align:left; padding-left:10px; width:30%; } .pz th code{ display:block; background:none; padding:0; font-size:12px; font-weight:400; margin-top:2px; } .pz td button{ width:100%; min-height:62px; border:0; background:#fff; font:600 14px/1.3 var(--titulo); padding:6px 4px; cursor:pointer; color:var(--tinta); } .pz td button.ok{ background:var(--verdes); color:var(--verde); } .pz td button.mal{ background:#F3E3E7; color:var(--acento); } .pz td button.q{ color:var(--banda); font-size:18px; } .pz td button[aria-pressed=true]{ outline:3px solid var(--tinta); outline-offset:-3px; } @container (max-width:560px){ .pz thead th, .pz tbody th{ font-size:11.5px; padding:8px 3px; } .pz th:first-child{ padding-left:6px; } .pz th code{ font-size:10.5px; } .pz td button{ font-size:12px; min-height:70px; } .pz .pz-narr{ min-height:9.4em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), CASOS = [["igual", "Llega la de siempre"], ["cambiada", "Alguien la ha cambiado"], ["nueva", "Hay una versión nueva"]], MODOS = [["suelta", "Solo el nombre", "sumafacil"], ["version", "Con la versión", "sumafacil==1.0"], ["huella", "Y con su huella", "…==1.0 --hash=…"]];
const DICE = { "igual/suelta": "Todo bien. El día que no pasa nada, las tres listas parecen iguales.", "igual/version": "Todo bien.", "igual/huella": "Todo bien, y además lo has **comprobado**.", "cambiada/suelta": "Se instala la cambiada, y pone que es la 1.0. **No te enteras.**", "cambiada/version": "La versión es la que pediste. El contenido, no. **Un número no dice qué hay dentro.**", "cambiada/huella": "pip compara la huella y **se niega**. Es el capítulo 6, trabajando.", "nueva/suelta": "Pone la 1.1 sin preguntar. Ayer tu programa usaba una cosa, y hoy, **otra que nadie ha leído**.", "nueva/version": "Se queda en la 1.0, la que probaste. Cambiarás cuando tú quieras.", "nueva/huella": "Se queda en la 1.0, y comprobada." };
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { s: null, v: {} }; MEMO.set(C.titulo, S); const P = D.piezas.casos;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pz"><div class="pz-cab"><span class="pz-tit"></span><span class="pz-etq"></span></div><p class="pz-idea"></p><p class="pz-narr" aria-live="polite"></p><table></table></div>';
  const q = s => el.querySelector(s); q(".pz-tit").textContent = C.titulo; q(".pz-etq").textContent = C.etiqueta || ""; q(".pz-idea").innerHTML = md(C.idea || "");
  function pinta() {
    q(".pz-narr").innerHTML = md(S.s ? DICE[S.s] : "Hay nueve casillas. Antes de pulsar cada una, piensa si se instala y **qué** se instala.");
    q("table").innerHTML = "<thead><tr><th>Tu lista dice…</th>" + CASOS.map(c => "<th>" + c[1] + "</th>").join("") + "</tr></thead><tbody>" + MODOS.map(m => "<tr><th>" + m[1] + "<code>" + m[2] + "</code></th>" + CASOS.map(c => { const k = c[0] + "/" + m[0], r = P[c[0]][m[0]], ok = !r.instala || r.buena; return '<td><button type="button" data-k="' + k + '" aria-pressed="' + (S.s === k) + '" class="' + (S.v[k] ? (ok ? "ok" : "mal") : "q") + '">' + (S.v[k] ? (r.instala ? (r.buena ? "✓ La " : "✕ La ") + r.instala + (r.buena ? "" : r.instala === "1.0" ? ", cambiada" : ", sin mirar") : "✓ No la instala") : "?") + "</button></td>"; }).join("") + "</tr>").join("") + "</tbody>";
    el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { S.s = b.dataset.k; S.v[S.s] = 1; pinta(); [...el.querySelectorAll("[data-k]")].find(x => x.dataset.k === S.s).focus({ preventScroll: true }); });
  }
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/agujeros.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
