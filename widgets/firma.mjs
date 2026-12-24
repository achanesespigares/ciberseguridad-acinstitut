// firma.mjs · Un documento firmado y cinco intentos (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Enseña lo que pasó en datos/firmas.json (herramientas/firmar.py).
const ESTILOS = `
.fr{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.fr *{ box-sizing:border-box; } .fr p{ margin:0; }
.fr-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .fr-tit{ font:700 18px/1.2 var(--titulo); } .fr-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.fr-idea{ color:var(--sub); max-width:72ch; } .fr code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.fr-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.fr-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .fr-b:hover{ background:var(--suave); } .fr button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.fr-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .fr-b.prim:hover{ background:var(--oscuro); } .fr-b:disabled{ opacity:.35; cursor:default; } .fr-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .fr-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.fr-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .fr-narr{ min-height:7.8em; } }
.fr:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .fr:fullscreen .fr-tit{ font-size:26px; }
.fr-d{ border:2px solid var(--tinta); padding:18px 18px 14px; display:grid; gap:14px; } .fr-d p{ font-size:19px; line-height:1.4; } .fr-d p mark{ background:#F0D9DF; color:var(--acento); font-weight:700; padding:0 3px; } .fr-d div{ border-top:1px dashed var(--filete); padding-top:9px; font:600 13px/1.4 var(--titulo); } .fr-d code{ display:block; background:none; padding:0; font-size:12.5px; font-weight:400; }
.fr-v{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; } .fr-v > div{ border:2px solid var(--verde); background:var(--verdes); padding:11px 12px; line-height:1.4; font-size:14.5px; } .fr-v > div.mal{ border-color:var(--acento); background:#F3E3E7; } .fr-v b{ font:600 13px var(--titulo); display:block; } .fr-v strong{ font:700 17px/1.4 var(--titulo); color:var(--verde); display:block; } .fr-v .mal strong{ color:var(--acento); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), DICE = ["Las dos cosas cuadran. Es lo que Ana firmó.", "La huella ya no cuadra, y la firma tampoco. Hasta aquí, las dos sirven.", "Aquí se separan. **Una huella la hace cualquiera**, y el tramposo ha hecho la suya. La firma no: le falta la llave de Ana.", "Una firma a mano se recorta y se pega. Esta **solo vale para el texto con el que se hizo**.", "Es una firma buena, pero de otra llave. Con la llave pública de Ana no cuadra."];
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { k: 0 }; MEMO.set(C.titulo, S); const O = D.casos[0].doc;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="fr"><div class="fr-cab"><span class="fr-tit"></span><span class="fr-etq"></span></div><p class="fr-idea"></p><div class="fr-fila">' + D.casos.map(c => '<button type="button" class="fr-b">' + esc(c.nombre) + "</button>").join("") + '</div><div class="fr-d"></div><div class="fr-v" aria-live="polite"></div><p class="fr-narr"></p></div>';
  const q = s => el.querySelector(s); q(".fr-tit").textContent = C.titulo; q(".fr-etq").textContent = C.etiqueta || ""; q(".fr-idea").innerHTML = md(C.idea || "");
  const marca = d => d === O ? esc(d) : d.length === O.length ? [...d].map((c, i) => c === O[i] ? esc(c) : "<mark>" + esc(c) + "</mark>").join("") : "<mark>" + esc(d) + "</mark>";
  function pinta() {
    const c = D.casos[S.k]; el.querySelectorAll(".fr-b").forEach((b, i) => b.setAttribute("aria-pressed", i === S.k));
    q(".fr-d").innerHTML = "<p>" + marca(c.doc) + "</p><div>Huella que lo acompaña<code>" + c.huella.slice(0, 32) + "…</code></div><div>Lleva " + esc(c.quien) + "<code>" + c.firma.slice(0, 32) + "…</code></div>";
    q(".fr-v").innerHTML = [["Si miras la huella", c.huella_ok, "Cuadra", "No cuadra"], ["Si miras la firma, con la llave pública de Ana", c.firma_ok, "Es de Ana, y está entero", "No vale"]].map(([t, ok, a, b]) => '<div class="' + (ok ? "" : "mal") + '"><b>' + t + "</b><strong>" + (ok ? "✓ " + a : "✕ " + b) + "</strong></div>").join(""); q(".fr-narr").innerHTML = md("**" + c.que + "** " + DICE[S.k]);
  }
  el.querySelectorAll(".fr-b").forEach((b, i) => b.onclick = () => { S.k = i; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/firmas.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
