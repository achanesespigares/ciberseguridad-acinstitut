// avisos.mjs · Diez funciones, un revisor automático y tú (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que pasó al ejecutarlo: datos/juicio.json (herramientas/juicio.py).
const ESTILOS = `
.av{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.av *{ box-sizing:border-box; } .av p{ margin:0; }
.av-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .av-tit{ font:700 18px/1.2 var(--titulo); } .av-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.av-idea{ color:var(--sub); max-width:72ch; } .av code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.av-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.av-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .av-b:hover{ background:var(--suave); } .av button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.av-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .av-b.prim:hover{ background:var(--oscuro); } .av-b:disabled{ opacity:.35; cursor:default; } .av-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .av-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.av-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .av-narr{ min-height:7.8em; } }
.av:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .av:fullscreen .av-tit{ font-size:26px; }
.av-f{ display:flex; flex-wrap:wrap; gap:6px; } .av-f button{ width:42px; height:42px; border:2px solid var(--tinta); background:#fff; font:700 15px/1 var(--titulo); cursor:pointer; color:var(--tinta); padding:0; } .av-f button.ok{ background:var(--verdes); border-color:var(--verde); color:var(--verde); } .av-f button.mal{ background:#F3E3E7; border-color:var(--acento); color:var(--acento); } .av-f button[aria-pressed=true]{ outline:3px solid var(--tinta); outline-offset:2px; }
.av-c{ background:var(--fondo); padding:12px 14px; font:500 13.5px/1.6 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; min-height:9.8em; margin:0; } .av-d{ border:2px solid var(--fila); padding:10px 12px; min-height:4.2em; line-height:1.45; } .av-d small{ display:block; font:600 12.5px/1.4 var(--titulo); color:var(--banda); } .av-d.si{ border-color:var(--acento); } @container (max-width:560px){ .av-c{ min-height:16em; font-size:12.5px; } .av .av-narr{ min-height:9.4em; } .av-d{ min-height:6em; } }
.av-t{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; } .av-t div{ border:2px solid var(--fila); padding:8px 6px; text-align:center; font:600 12.5px/1.3 var(--titulo); min-height:76px; } .av-t strong{ display:block; font:700 20px/1.35 var(--titulo); } @container (max-width:560px){ .av-t{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();
const ES = { B608: "Puede que se cuele una orden: estás montando la consulta pegando textos.", B311: "Este azar no sirve para cosas de seguridad.", B324: "MD5 es una huella débil para seguridad.", B605: "Abres una orden del sistema: puede que se cuele otra." };
export const cuenta = L => ({ acierta: L.filter(x => x.avisa && x.fallo).length, falsa: L.filter(x => x.avisa && !x.fallo).length, escapa: L.filter(x => !x.avisa && x.fallo).length, calla: L.filter(x => !x.avisa && !x.fallo).length });
function monta(D, C, el) {
  const L = D.diez, S = MEMO.get(C.titulo) || { k: 0, r: {} }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="av"><div class="av-cab"><span class="av-tit"></span><span class="av-etq"></span></div><p class="av-idea"></p><div class="av-f">' + L.map((x, i) => '<button type="button" data-k="' + i + '" aria-label="Función ' + (i + 1) + '">' + (i + 1) + '</button>').join("") + '</div><pre class="av-c"></pre><p class="av-d"></p><div class="av-fila"><button type="button" class="av-b" data-r="1">Tiene un fallo</button><button type="button" class="av-b" data-r="0">Está bien</button><button type="button" class="av-b prim av-sig">Siguiente ▶</button></div><p class="av-narr" aria-live="polite"></p><div class="av-t"></div></div>';
  const q = s => el.querySelector(s); q(".av-tit").textContent = C.titulo; q(".av-etq").textContent = C.etiqueta || ""; q(".av-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const x = L[S.k], r = S.r[S.k], n = Object.keys(S.r).length, V = L.filter((_, i) => S.r[i] !== undefined), c = cuenta(V);
    el.querySelectorAll("[data-k]").forEach((b, i) => { b.setAttribute("aria-pressed", i === S.k); b.className = S.r[i] === undefined ? "" : S.r[i] === L[i].fallo ? "ok" : "mal"; }); q(".av-c").textContent = x.codigo;
    q(".av-d").className = "av-d" + (x.avisa ? " si" : ""); q(".av-d").innerHTML = "<small>Lo que dice el revisor, traducido</small>" + (x.avisa ? "⚠ " + esc(ES[x.regla]) : "Nada.");
    el.querySelectorAll("[data-r]").forEach(b => { b.disabled = r !== undefined; b.setAttribute("aria-pressed", r === +b.dataset.r); });
    q(".av-narr").innerHTML = md(r === undefined ? "Lee la función, mira lo que dice el revisor y decide tú." : (r === x.fallo ? "Sí. " : "No. ") + x.porque + " " + (x.avisa ? (x.fallo ? "**El revisor acierta.**" : "**Falsa alarma.**") : x.fallo ? "**Al revisor se le escapa.**" : "**El revisor hace bien en callar.**")); q(".av-sig").disabled = S.k === L.length - 1;
    q(".av-t").innerHTML = [["Avisa, y es un fallo", c.acierta], ["Falsa alarma", c.falsa], ["Se le escapa", c.escapa], ["Calla, y está bien", c.calla]].map(([t, v]) => "<div>" + t + "<strong>" + (n ? v : "–") + "</strong></div>").join("");
  }
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { S.k = +b.dataset.k; pinta(); }); el.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { S.r[S.k] = +b.dataset.r; pinta(); }); q(".av-sig").onclick = () => { S.k++; pinta(); }; pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/juicio.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
