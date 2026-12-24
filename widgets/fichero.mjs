// fichero.mjs · Cuatro maneras de guardar claves, y qué consigue un ladrón (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Personas y claves inventadas. Datos y tiempos de datos/guardadas.json (herramientas/guardar.py).
const ESTILOS = `
.fi{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.fi *{ box-sizing:border-box; } .fi p{ margin:0; }
.fi-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .fi-tit{ font:700 18px/1.2 var(--titulo); } .fi-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.fi-idea{ color:var(--sub); max-width:72ch; } .fi code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.fi-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.fi-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .fi-b:hover{ background:var(--suave); } .fi button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.fi-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .fi-b.prim:hover{ background:var(--oscuro); } .fi-b:disabled{ opacity:.35; cursor:default; } .fi-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .fi-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.fi-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .fi-narr{ min-height:7.8em; } }
.fi:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .fi:fullscreen .fi-tit{ font-size:26px; }
.fi-t{ border:2px solid var(--tinta); } .fi-r{ display:grid; grid-template-columns:70px minmax(0,1fr) 132px; gap:10px; padding:9px 11px; border-top:1px solid var(--fila); align-items:center; min-height:46px; } .fi-r:first-child{ border-top:0; background:var(--tinta); color:#fff; font:600 13px/1.3 var(--titulo); min-height:0; } .fi-r b{ font:600 14px var(--titulo); }
.fi-r code{ background:none; padding:0; font-size:12.5px; line-height:1.45; } .fi-r code u{ text-decoration:none; color:var(--verde); font-weight:600; } .fi-r.ig code{ color:var(--acento); font-weight:600; } .fi-r em{ font:600 13px/1.3 var(--titulo); font-style:normal; color:var(--banda); overflow-wrap:anywhere; } .fi-r em.cae{ color:var(--acento); } .fi-r em.va{ color:var(--verde); }
@container (max-width:560px){ .fi-r{ grid-template-columns:50px minmax(0,1fr) 78px; gap:7px; padding:8px; min-height:60px; } .fi-r code{ font-size:11.5px; } .fi-r em{ font-size:12px; } .fi .fi-narr{ min-height:11em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), num = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "."), corta = h => h.slice(0, 16) + "…", MODOS = ["Tal cual", "Con huella", "Huella y sal", "Sal, y lenta"];
export const tiempo = s => s < 1 ? "menos de un segundo" : s < 90 ? Math.round(s) + " segundos" : s < 5400 ? Math.round(s / 60) + " minutos" : s < 172800 ? "unas " + Math.round(s / 3600) + " horas" : num(s / 86400) + " días";
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { m: 0, r: false }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="fi"><div class="fi-cab"><span class="fi-tit"></span><span class="fi-etq"></span></div><p class="fi-idea"></p><div class="fi-fila">' + MODOS.map(x => '<button type="button" class="fi-b fi-m">' + x + "</button>").join("") + '</div><div class="fi-fila"><button type="button" class="fi-b prim fi-lad">El ladrón prueba su lista ▶</button></div><p class="fi-narr" aria-live="polite"></p><div class="fi-t"></div></div>';
  const q = s => el.querySelector(s), G = D.gente, L = num(D.lista), t = D.tiempos; q(".fi-tit").textContent = C.titulo; q(".fi-etq").textContent = C.etiqueta || ""; q(".fi-idea").innerHTML = md(C.idea || "");
  const ANTES = ["Así está el archivo. No hay nada que probar: **las seis se leen**.", "Ya no se leen. Pero mira a **ana y a carla**: la misma huella. Quien se lo lleva sabe que usan la misma clave.", "A cada persona se le añade un trozo al azar, la **sal** (en verde), antes de hacer la huella. Ana y Carla ya no se parecen.", "Igual que antes, con una función hecha adrede para ser **lenta** y gastar memoria: `scrypt`, con " + D.scrypt.MiB + " MiB cada vez."];
  const DESPUES = ["", "Hace la huella de sus " + L + " claves **una sola vez**, y las compara con todo el archivo: " + tiempo(D.pruebas.huella * t.rapida_s) + ". Caen cuatro.", "La lista ya no vale para todos: hay que rehacerla con la sal de cada uno, **" + num(D.pruebas.sal) + " pruebas**. Pero son tan rápidas que tarda " + tiempo(D.pruebas.sal * t.rapida_s) + ". Caen las mismas cuatro.", "Las mismas " + num(D.pruebas.sal) + " pruebas, a " + t.lenta_s.toFixed(2).replace(".", ",") + " segundos cada una: **" + tiempo(D.pruebas.sal * t.lenta_s) + "**. Las claves malas caen, pero da tiempo a avisar y a cambiarlas."];
  function pinta() {
    const r = S.r && S.m > 0; el.querySelectorAll(".fi-m").forEach((b, i) => b.setAttribute("aria-pressed", i === S.m)); q(".fi-lad").disabled = !S.m || S.r; q(".fi-narr").innerHTML = md(r ? DESPUES[S.m] : ANTES[S.m]);
    q(".fi-t").innerHTML = '<div class="fi-r"><span>Quién</span><span>Lo que guarda la web</span><span>El ladrón sabe</span></div>' + G.map(g => { const v = S.m === 0 ? esc(g.clave) : S.m === 1 ? corta(g.huella) : "<u>" + g.sal.slice(0, 8) + "…</u> " + corta(S.m === 2 ? g.con_sal : g.lenta), ig = S.m < 2 && G.filter(x => x.clave === g.clave).length > 1, cae = S.m === 0 || (r && g.cae); return '<div class="fi-r' + (ig ? " ig" : "") + '"><b>' + g.quien + "</b><code>" + v + "</code><em class=\"" + (cae ? "cae" : r ? "va" : "") + '">' + (S.m === 0 ? "su clave" : cae ? esc(g.clave) : r ? "nada" : "—") + "</em></div>"; }).join("");
  }
  el.querySelectorAll(".fi-m").forEach((b, i) => b.onclick = () => { S.m = i; S.r = false; pinta(); }); q(".fi-lad").onclick = () => { S.r = true; pinta(); }; pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/guardadas.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
