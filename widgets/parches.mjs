// parches.mjs · Cuatro arreglos y cinco pruebas (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que pasó al ejecutarlo: datos/juicio.json (herramientas/juicio.py).
const ESTILOS = `
.pc{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pc *{ box-sizing:border-box; } .pc p{ margin:0; }
.pc-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pc-tit{ font:700 18px/1.2 var(--titulo); } .pc-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pc-idea{ color:var(--sub); max-width:72ch; } .pc code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.pc-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.pc-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .pc-b:hover{ background:var(--suave); } .pc button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pc-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .pc-b.prim:hover{ background:var(--oscuro); } .pc-b:disabled{ opacity:.35; cursor:default; } .pc-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pc-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.pc-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .pc-narr{ min-height:7.8em; } }
.pc:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .pc:fullscreen .pc-tit{ font-size:26px; }
.pc-c{ background:var(--fondo); padding:11px 13px; font:500 13.5px/1.55 var(--mono); overflow-wrap:anywhere; min-height:4.4em; } @container (max-width:560px){ .pc-c{ min-height:7.4em; } .pc .pc-narr{ min-height:9.4em; } } .pc-l{ display:grid; gap:6px; } .pc-l div{ display:grid; grid-template-columns:minmax(0,1fr) 8.6em; gap:10px; align-items:center; border:2px solid var(--fila); padding:9px 12px; min-height:46px; line-height:1.35; } .pc-l strong{ font:700 14px/1.3 var(--titulo); text-align:right; } .pc-l .ok{ border-color:var(--verde); background:var(--verdes); } .pc-l .ok strong{ color:var(--verde); } .pc-l .mal{ border-color:var(--acento); background:#F3E3E7; } .pc-l .mal strong{ color:var(--acento); } @container (max-width:560px){ .pc-l div{ grid-template-columns:minmax(0,1fr) 5.8em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), BOTON = ["Sin arreglar", "Quitar los apóstrofos", "Prohibir la palabra «or»", "Dejar un hueco"];
const COD = ["PEGA + t + \"'\"", "PEGA + t.replace(\"'\", \"\") + \"'\"", "[] if \"or\" in t.lower() else …", "\"… WHERE nombre = ?\", (t,)"];
const DICE = ["El punto de partida: así **se ve el fallo**. Dos pruebas pasan y tres no.", "El truco ya no funciona. Y D'Angelo **tampoco aparece**. Si solo hubieras probado el ataque, lo darías por bueno.", "Para el truco del libro. Pero **Victoria** lleva «or» dentro, y otro truco sin esa palabra pasa igual. Ha tapado un ejemplo, y no el fallo.", "Las cinco. Es también el más corto."];
function monta(D, C, el) {
  const A = D.arreglos, S = MEMO.get(C.titulo) || { k: 0, v: { 0: 1 } }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pc"><div class="pc-cab"><span class="pc-tit"></span><span class="pc-etq"></span></div><p class="pc-idea"></p><div class="pc-fila">' + BOTON.map(t => '<button type="button" class="pc-b">' + t + '</button>').join("") + '</div><div class="pc-c"></div><p class="pc-narr" aria-live="polite"></p><div class="pc-l"></div></div>';
  const q = s => el.querySelector(s); q(".pc-tit").textContent = C.titulo; q(".pc-etq").textContent = C.etiqueta || ""; q(".pc-idea").innerHTML = md(C.idea || "");
  function pinta() { const a = A.arreglos[S.k]; el.querySelectorAll(".pc-b").forEach((b, i) => b.setAttribute("aria-pressed", i === S.k)); q(".pc-c").textContent = COD[S.k]; q(".pc-narr").innerHTML = md(DICE[S.k]); q(".pc-l").innerHTML = A.pruebas.map((p, i) => '<div class="' + (a.pasa[i] ? "ok" : "mal") + '"><span>' + esc(p) + "</span><strong>" + (a.pasa[i] ? "✓ Pasa" : "✕ No pasa") + "</strong></div>").join(""); }
  el.querySelectorAll(".pc-b").forEach((b, i) => b.onclick = () => { S.k = i; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/juicio.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
