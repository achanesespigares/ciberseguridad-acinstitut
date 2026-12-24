// comentario.mjs · Un comentario en una página, pegado o traducido (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que pasó al ejecutar los programas del libro: datos/agujeros.json (herramientas/agujeros.py).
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
.co-c{ background:var(--fondo); padding:10px 12px; font:500 13px/1.55 var(--mono); overflow-wrap:anywhere; min-height:9.6em; } @container (max-width:560px){ .co-c{ min-height:19em; } } .co-v{ border:2px solid var(--tinta); } .co-v span{ display:block; background:var(--tinta); color:#fff; font:600 13px/1.3 var(--titulo); padding:7px 11px; } .co-v iframe{ display:block; width:100%; height:120px; border:0; background:#fff; } @container (max-width:560px){ .co-v iframe{ height:190px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), NOM = ["Uno normal", "Uno que grita", "Una desigualdad", "Uno con programa"];
const DICE = { "0rota": "Un comentario corriente. Todo bien.", "1rota": "El navegador ha leído una **etiqueta** de título, y ha hecho un título.", "2rota": "Un alumno pregunta con toda su buena fe, y su pregunta **se estropea**: el navegador cree que `<b y b>` es una etiqueta, y desaparece un trozo.", "3rota": "El comentario llevaba un programa, y **el navegador lo ha ejecutado**. Este solo pinta. Otro podría leer la pulsera de quien mira la página.", "0bien": "Se ve igual.", "1bien": "Se ve lo que escribió, tal cual. Queda feo, y no hace nada.", "2bien": "La pregunta se lee entera.", "3bien": "Es texto. Se lee y no se ejecuta." };
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { t: 0, m: "rota" }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="co"><div class="co-cab"><span class="co-tit"></span><span class="co-etq"></span></div><p class="co-idea"></p><div class="co-fila">' + NOM.map(t => '<button type="button" class="co-b co-t">' + t + '</button>').join("") + '</div><div class="co-fila"><button type="button" class="co-b co-m" data-m="rota">Pegando el texto</button><button type="button" class="co-b co-m" data-m="bien">Traduciendo los símbolos</button></div><p class="co-narr" aria-live="polite"></p><div class="co-v"><span>Lo que ve la gente</span><div class="co-f"></div></div><div class="co-c"></div></div>';
  const q = s => el.querySelector(s); q(".co-tit").textContent = C.titulo; q(".co-etq").textContent = C.etiqueta || ""; q(".co-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const c = D.comentarios[S.t]; el.querySelectorAll(".co-t").forEach((b, k) => b.setAttribute("aria-pressed", k === S.t)); el.querySelectorAll(".co-m").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === S.m)); q(".co-narr").innerHTML = md(DICE[S.t + S.m]); q(".co-c").textContent = c[S.m];
    // Un marco aparte y sin permisos: puede ejecutar su programa, pero no llega a esta página
    const f = document.createElement("iframe"); f.setAttribute("sandbox", "allow-scripts"); f.title = "El comentario, en una página aparte"; f.srcdoc = '<!doctype html><meta charset="utf-8"><style>body{font:16px/1.45 Arial,sans-serif;margin:12px;overflow-wrap:anywhere}p,h1{margin:0}h1{font-size:30px}</style><body>' + c[S.m]; q(".co-f").replaceChildren(f);
  }
  el.querySelectorAll(".co-t").forEach((b, k) => b.onclick = () => { S.t = k; pinta(); }); el.querySelectorAll(".co-m").forEach(b => b.onclick = () => { S.m = b.dataset.m; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/agujeros.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
