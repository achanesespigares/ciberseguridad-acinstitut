// fallo.mjs · Dos puertas, cuando algo falla (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que pasó al ejecutar los programas del libro: datos/agujeros.json (herramientas/agujeros.py).
const ESTILOS = `
.fl{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.fl *{ box-sizing:border-box; } .fl p{ margin:0; }
.fl-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .fl-tit{ font:700 18px/1.2 var(--titulo); } .fl-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.fl-idea{ color:var(--sub); max-width:72ch; } .fl code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.fl-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.fl-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .fl-b:hover{ background:var(--suave); } .fl button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.fl-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .fl-b.prim:hover{ background:var(--oscuro); } .fl-b:disabled{ opacity:.35; cursor:default; } .fl-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .fl-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.fl-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .fl-narr{ min-height:7.8em; } }
.fl:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .fl:fullscreen .fl-tit{ font-size:26px; }
.fl-d{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; } @container (max-width:560px){ .fl-d{ grid-template-columns:minmax(0,1fr); } } .fl-c{ border:2px solid var(--tinta); display:grid; align-content:start; } .fl-c h6{ margin:0; background:var(--tinta); color:#fff; font:600 14px/1.3 var(--titulo); padding:8px 11px; } .fl-c div{ padding:9px 11px; border-top:1px solid var(--fila); line-height:1.45; font-size:14.5px; min-height:5.4em; } .fl-c div small{ display:block; font:600 12px/1.4 var(--titulo); color:var(--banda); } .fl-c strong{ font:700 17px/1.4 var(--titulo); } .fl-c .mal{ background:#F3E3E7; } .fl-c .mal strong{ color:var(--acento); } .fl-c .ok strong{ color:var(--verde); } .fl-c div.en{ min-height:0; } .fl-c div code{ background:none; padding:0; font-size:12.5px; } .fl-c .ap{ min-height:7.4em; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), DEBE = [true, false, false, false], NOM = ["Ana, con permiso", "Luis, sin permiso", "La lista no contesta", "Llega un dato raro"];
const DICE = ["Las dos puertas abren a Ana. Aquí no se distinguen.", "Las dos cierran a Luis. La buena, además, **lo apunta**. Un intento no es nada; doscientos seguidos, sí.", "Se cae la base de datos y la puerta mala **deja entrar a Luis**. Y de paso le enseña dónde está y con qué usuario se entra.", "Nadie pensó en esto al programarla. La mala abre. La buena cierra: **lo que no entiende, no pasa**."];
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { k: 0 }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="fl"><div class="fl-cab"><span class="fl-tit"></span><span class="fl-etq"></span></div><p class="fl-idea"></p><div class="fl-fila">' + NOM.map(t => '<button type="button" class="fl-b">' + t + "</button>").join("") + '</div><p class="fl-narr" aria-live="polite"></p><div class="fl-d"></div></div>';
  const q = s => el.querySelector(s); q(".fl-tit").textContent = C.titulo; q(".fl-etq").textContent = C.etiqueta || ""; q(".fl-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const f = D.fallos[S.k], suelta = /10\.0\.3\.7|NoneType/; el.querySelectorAll(".fl-b").forEach((b, i) => b.setAttribute("aria-pressed", i === S.k)); q(".fl-narr").innerHTML = md(DICE[S.k]);
    q(".fl-d").innerHTML = [["mal", "Si falla, que pase"], ["bien", "Si falla, no pasa"]].map(([k, t]) => { const r = f[k], ok = r.entra === DEBE[S.k]; return '<section class="fl-c"><h6>' + t + '</h6><div class="en ' + (ok ? "ok" : "mal") + '"><small>¿Entra?</small><strong>' + (r.entra ? "Sí" : "No") + (ok ? "" : ", y no debería") + '</strong></div><div class="' + (suelta.test(r.ve) ? "mal" : "") + '"><small>Lo que ve la persona</small>' + esc(r.ve) + '</div><div class="ap"><small>Lo que queda apuntado</small>' + (r.apunta ? "<code>" + esc(r.apunta) + "</code>" : "Nada") + "</div></section>"; }).join("");
  }
  el.querySelectorAll(".fl-b").forEach((b, i) => b.onclick = () => { S.k = i; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/agujeros.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
