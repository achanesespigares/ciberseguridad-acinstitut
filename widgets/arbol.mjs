// arbol.mjs · Las piezas que llegan al instalar una (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lista de datos/arbol.json (herramientas/arbol.py), con su fecha.
const ESTILOS = `
.ar{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ar *{ box-sizing:border-box; } .ar p{ margin:0; }
.ar-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ar-tit{ font:700 18px/1.2 var(--titulo); } .ar-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ar-idea{ color:var(--sub); max-width:72ch; } .ar code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ar-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ar-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .ar-b:hover{ background:var(--suave); } .ar button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ar-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ar-b.prim:hover{ background:var(--oscuro); } .ar-b:disabled{ opacity:.35; cursor:default; } .ar-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ar-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.ar-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ar-narr{ min-height:7.8em; } }
.ar:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .ar:fullscreen .ar-tit{ font-size:26px; }
.ar-n{ display:grid; grid-template-columns:7em minmax(0,1fr); gap:10px; align-items:start; border-top:1px solid var(--fila); padding-top:9px; font:600 13px/1.35 var(--titulo); } .ar-n small{ display:block; font:400 12.5px/1.3 var(--texto); color:var(--banda); } .ar-c{ display:flex; flex-wrap:wrap; gap:5px; } .ar-c button{ width:26px; height:26px; border:1.5px solid var(--tinta); border-radius:5px; background:#fff; padding:0; cursor:pointer; } .ar-c button:hover{ background:var(--suave); } .ar-c button.via{ background:#F0D9DF; border-color:var(--acento); } .ar-c button.sel{ background:var(--acento); border-color:var(--acento); } .ar-c.pend{ color:var(--filete); font:400 14px var(--texto); } @container (max-width:560px){ .ar-n{ grid-template-columns:5.4em minmax(0,1fr); gap:8px; } }
.ar-via{ font:500 14px/1.6 var(--mono); border:2px solid var(--tinta); padding:9px 12px; min-height:4.6em; overflow-wrap:anywhere; } .ar-via b{ color:var(--acento); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();
function monta(D, C, el) {
  const P = D.piezas, T = Object.fromEntries(P.map(p => [p.n, p])), NIV = Math.max(...P.map(p => p.nivel)), S = MEMO.get(C.titulo) || { k: 0, s: null }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ar"><div class="ar-cab"><span class="ar-tit"></span><span class="ar-etq"></span></div><p class="ar-idea"></p><div class="ar-fila"><button type="button" class="ar-b prim ar-sig">¿Y qué necesita? ▶</button><button type="button" class="ar-b ar-cero">Empezar de nuevo</button></div><p class="ar-narr" aria-live="polite"></p><div class="ar-l" style="display:grid;gap:9px"></div><p class="ar-via"></p></div>';
  const q = s => el.querySelector(s); q(".ar-tit").textContent = C.titulo; q(".ar-etq").textContent = C.etiqueta || ""; q(".ar-idea").innerHTML = md(C.idea || "");
  const camino = n => { const r = []; while (n) { r.unshift(n); n = T[n].por; } return r; };
  function pinta() {
    const n = P.filter(p => p.nivel <= S.k).length, c = S.s ? camino(S.s) : [];
    q(".ar-narr").innerHTML = md(!S.k ? "Has pedido **una** pieza, `" + D.pide + "`. Es un programa muy conocido para escribir cuadernos." : S.k < NIV ? "Van **" + n + "**. Y cada una de las nuevas también necesita las suyas." : "Pediste 1 y han llegado **" + n + "**. Y todas tienen tus permisos: se ejecutan como si fueras tú. Pulsa cualquiera.");
    q(".ar-l").innerHTML = Array.from({ length: NIV + 1 }, (_, k) => { const L = P.filter(p => p.nivel === k); return '<div class="ar-n"><span>' + (k ? "Paso " + k : "Lo que pides") + "<small>" + (k <= S.k ? L.length + (L.length === 1 ? " pieza" : " piezas") : "") + '</small></span><div class="ar-c' + (k > S.k ? ' pend">…' : '">' + L.map(p => '<button type="button" data-n="' + esc(p.n) + '" title="' + esc(p.n) + '" aria-label="' + esc(p.n) + '" class="' + (p.n === S.s ? "sel" : c.includes(p.n) ? "via" : "") + '"></button>').join("")) + "</div></div>"; }).join("");
    q(".ar-via").innerHTML = S.s ? c.map((x, i) => i === c.length - 1 ? "<b>" + esc(x) + " " + esc(T[x].v) + "</b>" : esc(x)).join(" → ") : "Pulsa un cuadro para saber cómo se llama y quién lo ha traído."; q(".ar-sig").disabled = S.k === NIV;
    el.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { S.s = b.dataset.n; pinta(); [...el.querySelectorAll("[data-n]")].find(x => x.dataset.n === S.s).focus({ preventScroll: true }); });
  }
  q(".ar-sig").onclick = () => { S.k++; pinta(); }; q(".ar-cero").onclick = () => { S.k = 0; S.s = null; pinta(); }; pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/arbol.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
