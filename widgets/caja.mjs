// caja.mjs · Un nombre que no cabe en su caja (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que pasó al ejecutar los programas del libro: datos/agujeros.json (herramientas/agujeros.py).
const ESTILOS = `
.cj{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.cj *{ box-sizing:border-box; } .cj p{ margin:0; }
.cj-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .cj-tit{ font:700 18px/1.2 var(--titulo); } .cj-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.cj-idea{ color:var(--sub); max-width:72ch; } .cj code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.cj-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.cj-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .cj-b:hover{ background:var(--suave); } .cj button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.cj-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .cj-b.prim:hover{ background:var(--oscuro); } .cj-b:disabled{ opacity:.35; cursor:default; } .cj-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .cj-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.cj-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .cj-narr{ min-height:7.8em; } }
.cj:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .cj:fullscreen .cj-tit{ font-size:26px; }
.cj-m{ display:grid; grid-template-columns:repeat(12,minmax(0,1fr)); gap:3px; } .cj-m > span{ grid-column:span 8; font:600 13px/1.3 var(--titulo); padding-bottom:3px; } .cj-m > span + span{ grid-column:span 4; } .cj-m > .cj-solo{ color:var(--acento); } .cj-m i{ font-style:normal; border:2px solid var(--tinta); text-align:center; padding:7px 0; font:600 18px/1.2 var(--mono); min-height:54px; } .cj-m i small{ display:block; font:400 11px/1.3 var(--mono); color:var(--banda); } .cj-m i.p{ border-color:var(--acento); } .cj-m i.vac{ color:var(--filete); } .cj-m i.roto{ background:var(--acento); color:#fff; } .cj-m i.roto small{ color:#fff; } @container (max-width:560px){ .cj-m{ grid-template-columns:repeat(4,minmax(0,1fr)); } .cj-m > span, .cj-m > span + span{ grid-column:1/-1; } }
.cj-v{ padding:11px 13px; font:700 16px/1.4 var(--titulo); background:var(--verde); color:#fff; min-height:3.4em; } .cj-v.mal{ background:var(--acento); } .cj-v.neu{ background:var(--fondo); color:var(--tinta); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), CH = { "c3ad": "í" };
const DICE = { "0mal": "Tres letras y un **cero**, que marca el final. Sobra sitio.", "1mal": "Siete letras y el cero. **Cabe justo.**", "2mal": "Ocho letras. El cero ya no cabe, y cae **en la caja de al lado**. Como allí había un cero, no se nota. El fallo está, y nadie lo ve.", "3mal": "Tiene ocho letras, pero la í ocupa **dos bytes**. La ene cae en la caja del permiso, y Valentín **acaba de hacerse profe** sin querer.", "0bien": "Cabe, y se guarda.", "1bien": "Cabe, y se guarda.", "2bien": "Antes de escribir, mide. No cabe, lo dice y **no toca nada**.", "3bien": "Mide en bytes, no en letras. No cabe, y no toca nada." };
function monta(D, C, el) {
  const E = D.caja.escribe, S = MEMO.get(C.titulo) || { k: 0, m: "mal" }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="cj"><div class="cj-cab"><span class="cj-tit"></span><span class="cj-etq"></span></div><p class="cj-idea"></p><div class="cj-fila">' + E.map(e => '<button type="button" class="cj-b cj-t">' + e.nombre + "</button>").join("") + '</div><div class="cj-fila"><button type="button" class="cj-b cj-k" data-m="mal">Sin medir</button><button type="button" class="cj-b cj-k" data-m="bien">Midiendo antes</button></div><p class="cj-narr" aria-live="polite"></p><div class="cj-m"></div><p class="cj-v"></p></div>';
  const q = s => el.querySelector(s); q(".cj-tit").textContent = C.titulo; q(".cj-etq").textContent = C.etiqueta || ""; q(".cj-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const e = E[S.k], r = e[S.m], B = r.memoria.match(/../g), toca = i => S.m === "mal" && i > 7 && i <= e.bytes, letra = i => B[i] === "00" ? "0" : B[i] === "c3" ? "í" : B[i] === "ad" ? "·" : String.fromCharCode(parseInt(B[i], 16));
    el.querySelectorAll(".cj-t").forEach((b, i) => b.setAttribute("aria-pressed", i === S.k)); el.querySelectorAll(".cj-k").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === S.m)); q(".cj-narr").innerHTML = md(DICE[S.k + S.m]);
    q(".cj-m").innerHTML = "<span>nombre · 8 bytes</span>" + '<span class="cj-solo">profe · 4 bytes</span>' + B.map((b, i) => '<i class="' + (i > 7 ? "p " : "") + (toca(i) ? "roto" : b === "00" ? "vac" : "") + '">' + letra(i) + "<small>" + b + "</small></i>").join("");
    if (el.clientWidth < 600) { const c = [...q(".cj-m").children]; q(".cj-m").replaceChildren(c[0], ...c.slice(2, 10), c[1], ...c.slice(10)); }
    q(".cj-v").className = "cj-v " + (!r.ok ? "" : r.profe ? "mal" : "neu"); q(".cj-v").textContent = !r.ok ? "«Ese nombre no cabe.» Todo sigue como estaba." : r.profe ? "profe = " + r.profe + ". No es cero, así que el programa cree que es profe." : "profe = 0. No es profe.";
  }
  el.querySelectorAll(".cj-t").forEach((b, i) => b.onclick = () => { S.k = i; pinta(); }); el.querySelectorAll(".cj-k").forEach(b => b.onclick = () => { S.m = b.dataset.m; pinta(); }); pinta(); requestAnimationFrame(pinta);
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/agujeros.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
