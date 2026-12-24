// dias.mjs · Una semana con un espejo y con copias por días (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Enseña lo que pasó en datos/copias.json (herramientas/copias.py).
const ESTILOS = `
.ds{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ds *{ box-sizing:border-box; } .ds p{ margin:0; }
.ds-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ds-tit{ font:700 18px/1.2 var(--titulo); } .ds-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ds-idea{ color:var(--sub); max-width:72ch; } .ds code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ds-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ds-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .ds-b:hover{ background:var(--suave); } .ds button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ds-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ds-b.prim:hover{ background:var(--oscuro); } .ds-b:disabled{ opacity:.35; cursor:default; } .ds-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ds-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.ds-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ds-narr{ min-height:7.8em; } }
.ds:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .ds:fullscreen .ds-tit{ font-size:26px; }
.ds-dia{ display:flex; gap:6px; } .ds-dia span{ flex:1; text-align:center; font:600 13px/1 var(--titulo); padding:9px 2px; border-bottom:4px solid var(--fila); color:var(--banda); overflow:hidden; } .ds-dia u{ text-decoration:none; } @container (max-width:560px){ .ds-dia u{ display:none; } } .ds-dia .ya{ border-color:var(--filete); color:var(--tinta); } .ds-dia .hoy{ border-color:var(--acento); color:var(--acento); }
.ds-dos{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; } @container (max-width:560px){ .ds-dos{ grid-template-columns:minmax(0,1fr); } } .ds-c{ border:2px solid var(--tinta); min-height:220px; } @container (max-width:560px){ .ds-c{ min-height:96px; } } .ds-c h6{ margin:0; background:var(--tinta); color:#fff; font:600 14px/1.3 var(--titulo); padding:8px 11px; } .ds-c > div{ padding:10px; display:flex; flex-wrap:wrap; gap:6px; align-content:start; }
.ds-a{ font:500 13px/1 var(--mono); border:1.5px solid var(--tinta); border-radius:5px; padding:6px 8px; background:#fff; } .ds-a.v{ border-color:var(--verde); background:var(--verde); color:#fff; } .ds-f{ width:100%; font:600 12.5px/1.4 var(--titulo); color:var(--banda); } .ds-f span{ font:500 12.5px var(--mono); color:var(--tinta); } .ds-f .v{ background:var(--verde); color:#fff; padding:1px 4px; border-radius:3px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { k: 0 }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ds"><div class="ds-cab"><span class="ds-tit"></span><span class="ds-etq"></span></div><p class="ds-idea"></p><div class="ds-fila"><button type="button" class="ds-b ds-atras" aria-label="Día anterior">◀</button><button type="button" class="ds-b prim ds-sigue">Día ▶</button></div><div class="ds-dia">' + D.map(d => "<span>" + d.dia.slice(0, 3) + "<u>" + d.dia.slice(3) + "</u></span>").join("") + '</div><p class="ds-narr" aria-live="polite"></p><div class="ds-dos"><section class="ds-c"><h6>Tu carpeta</h6><div></div></section><section class="ds-c"><h6>El espejo</h6><div></div></section><section class="ds-c"><h6>Copias por días</h6><div></div></section></div></div>';
  const q = s => el.querySelector(s), c = [...el.querySelectorAll(".ds-c > div")]; q(".ds-tit").textContent = C.titulo; q(".ds-etq").textContent = C.etiqueta || ""; q(".ds-idea").innerHTML = md(C.idea || "");
  const fi = l => l.map(x => '<span class="ds-a' + (x === "viaje" ? " v" : "") + '">' + x + "</span>").join("");
  function pinta() {
    const d = D[S.k]; el.querySelectorAll(".ds-dia span").forEach((x, i) => x.className = i === S.k ? "hoy" : i < S.k ? "ya" : "");
    q(".ds-narr").innerHTML = "<b>" + d.dia + ".</b> " + esc(d.nota) + (S.k === 4 ? " El espejo **lo borró también**, el mismo miércoles. En la copia del martes sigue.".replace(/\*\*(.+?)\*\*/, "<b>$1</b>") : "");
    c[0].innerHTML = fi(d.mia); c[1].innerHTML = fi(d.espejo); c[2].innerHTML = Object.entries(d.fechas).map(([f, l]) => '<p class="ds-f">' + f + ": <span>" + l.map(x => x === "viaje" ? '<span class="v">viaje</span>' : x).join(", ") + "</span></p>").join("");
    q(".ds-atras").disabled = !S.k; q(".ds-sigue").disabled = S.k === D.length - 1;
  }
  q(".ds-sigue").onclick = () => { S.k++; pinta(); }; q(".ds-atras").onclick = () => { S.k--; pinta(); }; pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/copias.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
