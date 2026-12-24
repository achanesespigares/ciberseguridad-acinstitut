// frase.mjs · Un nombre dentro de una orden, pegado o en su hueco (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que pasó al ejecutar los programas del libro: datos/agujeros.json (herramientas/agujeros.py).
const ESTILOS = `
.fs{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.fs *{ box-sizing:border-box; } .fs p{ margin:0; }
.fs-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .fs-tit{ font:700 18px/1.2 var(--titulo); } .fs-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.fs-idea{ color:var(--sub); max-width:72ch; } .fs code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.fs-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.fs-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .fs-b:hover{ background:var(--suave); } .fs button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.fs-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .fs-b.prim:hover{ background:var(--oscuro); } .fs-b:disabled{ opacity:.35; cursor:default; } .fs-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .fs-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.fs-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .fs-narr{ min-height:7.8em; } }
.fs:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .fs:fullscreen .fs-tit{ font-size:26px; }
.fs-o{ border:2px solid var(--tinta); padding:13px 14px; font:500 15.5px/1.75 var(--mono); overflow-wrap:anywhere; min-height:5.4em; } .fs-o b{ font-weight:600; padding:2px 5px; border-radius:4px; background:var(--verdes); color:var(--verde); } .fs-o b.or{ background:var(--acento); color:#fff; } .fs-o small{ display:block; font:600 13px/1.5 var(--titulo); color:var(--banda); margin-top:6px; }
.fs-r{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; } .fs-r > div{ border:2px solid var(--tinta); text-align:center; padding:9px 4px; font:600 14px/1.35 var(--titulo); min-height:62px; } .fs-r > div.no{ border-color:var(--fila); color:var(--filete); } .fs-r > div.mal{ border-color:var(--acento); background:#F3E3E7; color:var(--acento); } .fs-r strong{ display:block; font:700 18px/1.3 var(--mono); } .fs-r > p{ grid-column:1/-1; border:2px solid var(--acento); background:#F3E3E7; color:var(--acento); padding:9px 12px; min-height:62px; font:600 14px/1.4 var(--titulo); } .fs-r > p code{ background:none; display:block; color:var(--acento); font-weight:400; padding:0; } @container (max-width:480px){ .fs-r{ grid-template-columns:repeat(2,minmax(0,1fr)); } .fs-r > p{ min-height:132px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), TODOS = [["Ana", 8.5], ["Luis", 6], ["Eva", 9.5], ["D'Angelo", 7]], NOM = ["Ana", "Zoe", "D'Angelo", "' OR '1'='1"];
const DICE = { "0rota": "Funciona. Con un nombre normal, nadie nota nada.", "1rota": "Zoe no está en la lista, y no sale nadie. Correcto.", "2rota": "D'Angelo es un alumno de verdad, y **el programa se rompe con él**. Su apóstrofo ha cerrado las comillas antes de tiempo. No hace falta ningún atacante.", "3rota": "La orden ahora dice: «el nombre es nada, **o 1 es igual a 1**». Eso es verdad siempre, y salen todos.", "0bien": "Igual que antes.", "1bien": "Igual que antes.", "2bien": "Lo encuentra. El apóstrofo es una letra más del nombre.", "3bien": "Busca a alguien que se llame **exactamente así**. No hay nadie." };
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { t: 0, m: "rota" }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="fs"><div class="fs-cab"><span class="fs-tit"></span><span class="fs-etq"></span></div><p class="fs-idea"></p><div class="fs-fila">' + D.frase.map((f, i) => '<button type="button" class="fs-b fs-t">' + esc(f.texto) + "</button>").join("") + '</div><div class="fs-fila"><button type="button" class="fs-b fs-m" data-m="rota">Pegando el texto</button><button type="button" class="fs-b fs-m" data-m="bien">Con un hueco</button></div><p class="fs-narr" aria-live="polite"></p><div class="fs-o"></div><div class="fs-r"></div></div>';
  const q = s => el.querySelector(s); q(".fs-tit").textContent = C.titulo; q(".fs-etq").textContent = C.etiqueta || ""; q(".fs-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const f = D.frase[S.t], r = f[S.m], t = f.texto, i = t.indexOf("'"), a = i < 0 ? t : t.slice(0, i), z = i < 0 ? "" : t.slice(i), toca = n => Array.isArray(r) && r.some(x => x[0] === n);
    el.querySelectorAll(".fs-t").forEach((b, k) => b.setAttribute("aria-pressed", k === S.t)); el.querySelectorAll(".fs-m").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === S.m)); q(".fs-narr").innerHTML = md(DICE[S.t + S.m]);
    q(".fs-o").innerHTML = "SELECT nombre, nota FROM notas WHERE nombre = " + (S.m === "rota" ? "'" + (a ? "<b>" + esc(a) + "</b>" : "") + (z ? '<b class="or">' + esc(z) + "</b>" : "") + "'<small>" + (z ? "En rojo, lo que ha dejado de ser un nombre y se lee como parte de la orden." : "En verde, lo que ha escrito la persona.") + "</small>" : '?<small>Y aparte, para el hueco:</small><b>' + esc(t) + "</b>");
    q(".fs-r").innerHTML = Array.isArray(r) ? TODOS.map(([n, v]) => '<div class="' + (!toca(n) ? "no" : t !== n ? "mal" : "") + '">' + esc(n) + "<strong>" + (toca(n) ? String(v).replace(".", ",") : "—") + "</strong></div>").join("") : "<p>El programa se para<code>" + esc(r) + "</code></p>";
  }
  el.querySelectorAll(".fs-t").forEach((b, k) => b.onclick = () => { S.t = k; pinta(); }); el.querySelectorAll(".fs-m").forEach(b => b.onclick = () => { S.m = b.dataset.m; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/agujeros.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
