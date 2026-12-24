// eco.mjs · Pedir más bytes de los que has mandado (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que pasó al ejecutar los programas del libro: datos/agujeros.json (herramientas/agujeros.py).
const ESTILOS = `
.ec{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ec *{ box-sizing:border-box; } .ec p{ margin:0; }
.ec-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ec-tit{ font:700 18px/1.2 var(--titulo); } .ec-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ec-idea{ color:var(--sub); max-width:72ch; } .ec code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ec-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ec-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .ec-b:hover{ background:var(--suave); } .ec button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ec-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ec-b.prim:hover{ background:var(--oscuro); } .ec-b:disabled{ opacity:.35; cursor:default; } .ec-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ec-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.ec-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ec-narr{ min-height:7.8em; } }
.ec:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .ec:fullscreen .ec-tit{ font-size:26px; }
.ec-m{ display:grid; grid-template-columns:repeat(24,minmax(0,1fr)); gap:2px; } .ec-m > span{ grid-column:span 8; font:600 13px/1.3 var(--titulo); } .ec-m > span + span{ grid-column:span 16; } .ec-m > .ec-otra{ color:var(--acento); } .ec-m i{ font:600 15px/34px var(--mono); font-style:normal; text-align:center; border:1.5px solid var(--filete); height:37px; } .ec-m i.p{ border-color:var(--acento); } .ec-m i.da{ background:var(--verde); border-color:var(--verde); color:#fff; } .ec-m i.fuga{ background:var(--acento); border-color:var(--acento); color:#fff; } .ec-m i.v{ color:var(--filete); } @container (max-width:560px){ .ec-m{ grid-template-columns:repeat(8,minmax(0,1fr)); } .ec-m > span, .ec-m > span + span{ grid-column:1/-1; } }
.ec-v{ padding:11px 13px; font:600 16px/1.4 var(--mono); border:2px solid var(--tinta); min-height:3.2em; } .ec-v b{ background:var(--acento); color:#fff; padding:1px 3px; } .ec-v small{ display:block; font:600 12.5px/1.4 var(--titulo); color:var(--banda); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), TODO = "hola\0\0\0\0clave=girasol7\0\0";
const DICE = { "4mal": "Pides 4 y te devuelve 4. Lo justo.", "8mal": "Has mandado 4 letras y dices que son 8. Te da las 4 y los huecos. Aún no se nota.", "12mal": "Con 12 ya se sale de su caja, y te da **lo que hay al lado**.", "22mal": "Con 22, te llevas la clave entera de otra persona. Nadie ha roto ninguna cerradura: **se la has pedido, y te la ha dado**.", "4bien": "Pides lo que mandaste. Adelante.", "8bien": "Dices 8 y mandaste 4. No cuadra: **no contesta**.", "12bien": "No contesta.", "22bien": "No contesta." };
function monta(D, C, el) {
  const E = D.caja.lee, S = MEMO.get(C.titulo) || { k: 0, m: "mal" }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ec"><div class="ec-cab"><span class="ec-tit"></span><span class="ec-etq"></span></div><p class="ec-idea"></p><div class="ec-fila">' + E.map(e => '<button type="button" class="ec-b ec-t">«hola», y pido ' + e.pide + "</button>").join("") + '</div><div class="ec-fila"><button type="button" class="ec-b ec-k" data-m="mal">Sin medir</button><button type="button" class="ec-b ec-k" data-m="bien">Midiendo antes</button></div><p class="ec-narr" aria-live="polite"></p><div class="ec-m"></div><p class="ec-v"></p></div>';
  const q = s => el.querySelector(s); q(".ec-tit").textContent = C.titulo; q(".ec-etq").textContent = C.etiqueta || ""; q(".ec-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const e = E[S.k], r = e[S.m], n = r.da.length;
    el.querySelectorAll(".ec-t").forEach((b, i) => b.setAttribute("aria-pressed", i === S.k)); el.querySelectorAll(".ec-k").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === S.m)); q(".ec-narr").innerHTML = md(DICE[e.pide + S.m]);
    const c = [...TODO].map((x, i) => '<i class="' + (i > 7 ? "p " : "") + (i < n ? (i > 7 ? "fuga" : "da") : x === "\0" ? "v" : "") + '">' + (x === "\0" ? "·" : x) + "</i>"), a = "<span>Lo que mandaste · 8 bytes</span>", b = "<span class=\"ec-otra\">Lo de otra persona · 16 bytes</span>"; q(".ec-m").innerHTML = el.clientWidth < 600 ? a + c.slice(0, 8).join("") + b + c.slice(8).join("") : a + b + c.join("");
    q(".ec-v").innerHTML = "<small>Lo que te devuelve</small>" + (r.ok ? esc(r.da.slice(0, 8)) + (n > 8 ? "<b>" + esc(r.da.slice(8)) + "</b>" : "") : "—");
  }
  el.querySelectorAll(".ec-t").forEach((b, i) => b.onclick = () => { S.k = i; pinta(); }); el.querySelectorAll(".ec-k").forEach(b => b.onclick = () => { S.m = b.dataset.m; pinta(); }); pinta(); requestAnimationFrame(pinta);
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/agujeros.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
