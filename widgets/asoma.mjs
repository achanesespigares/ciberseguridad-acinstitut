// asoma.mjs · Lo que se ve en una web, y lo que llega además (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que encontró programas/20-revisa.py: datos/propia.json (herramientas/propia.py).
const ESTILOS = `
.as{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.as *{ box-sizing:border-box; } .as p{ margin:0; }
.as-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .as-tit{ font:700 18px/1.2 var(--titulo); } .as-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.as-idea{ color:var(--sub); max-width:72ch; } .as code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.as-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.as-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .as-b:hover{ background:var(--suave); } .as button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.as-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .as-b.prim:hover{ background:var(--oscuro); } .as-b:disabled{ opacity:.35; cursor:default; } .as-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .as-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.as-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .as-narr{ min-height:7.8em; } }
.as:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .as:fullscreen .as-tit{ font-size:26px; }
.as-d{ display:grid; grid-template-columns:minmax(0,5fr) minmax(0,7fr); gap:14px; align-items:start; } @container (max-width:600px){ .as-d{ grid-template-columns:minmax(0,1fr); } }
.as-p{ border:2px solid var(--tinta); } .as-p > span{ display:block; background:var(--tinta); color:#fff; font:600 13px/1.3 var(--titulo); padding:7px 11px; } .as-p > div{ padding:14px; display:grid; gap:10px; line-height:1.45; } .as-p strong{ font:700 21px/1.2 var(--titulo); } .as-p svg{ width:100%; height:auto; display:block; } .as-p u{ color:var(--acento); }
.as-l{ display:grid; gap:8px; } .as-l button{ display:grid; grid-template-columns:8.2em minmax(0,1fr); gap:10px; align-items:center; text-align:left; border:2px solid var(--fila); background:#fff; padding:9px 11px; min-height:58px; cursor:pointer; color:var(--tinta); font:400 14px/1.35 var(--texto); } .as-l button b{ font:600 14px/1.3 var(--titulo); } .as-l button:hover{ background:var(--suave); } .as-l button.mal{ border-color:var(--acento); background:#F3E3E7; } .as-l button.ok{ border-color:var(--verde); background:var(--verdes); } .as-l button[aria-pressed=true]{ outline:3px solid var(--tinta); outline-offset:-1px; } .as-l i{ font-style:normal; display:block; overflow-wrap:anywhere; } @container (max-width:600px){ .as-l button{ grid-template-columns:6.6em minmax(0,1fr); min-height:64px; } .as .as-narr{ min-height:10.8em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();
export const GRUPOS = [["El código", ["comentario", "oculto"]], ["La foto", ["foto"]], ["El documento", ["documento"]], ["La carpeta", ["olvidado"]], ["Las piezas", ["de fuera"]], ["El servidor", ["cartel", "servidor"]]];
const MAL = ["Un comentario y un párrafo tapado con CSS. **No se ven, pero llegan**: con «Ver código fuente» los lee cualquiera, y los alumnos lo saben.", "La foto lleva dentro **dónde se hizo**. Aquí es un punto en el mar. En la tuya podría ser tu casa.", "El PDF guarda su título antiguo y el nombre del ordenador. Se ven en «Propiedades».", "Nadie enlaza ese archivo. Pero el servidor enseña **la carpeta entera** a quien borra el final de la dirección.", "Cada visita avisa también a estas dos webs. Quizá te parezca bien. Lo malo es **no saberlo**.", "Faltan tres instrucciones para el navegador, y sobra decir qué versión usas."];
const BIEN = ["Borrado. Lo que no debe leerse, **no se envía**.", "La misma foto, guardada otra vez sin los datos de dentro.", "Queda un título, el bueno. Lo ha puesto alguien a propósito.", "El archivo ya no está, y la carpeta no se enseña.", "Las letras y el contador, fuera. No hacían falta.", "Las tres instrucciones están puestas, y no dice versión."];
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { m: "antes", v: {}, s: null }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="as"><div class="as-cab"><span class="as-tit"></span><span class="as-etq"></span></div><p class="as-idea"></p><div class="as-fila"><button type="button" class="as-b as-m" data-m="antes">Antes</button><button type="button" class="as-b as-m" data-m="despues">Después de arreglarla</button></div><p class="as-narr" aria-live="polite"></p><div class="as-d"><div class="as-p"><span>Lo que ves</span><div><strong>Taller de robótica</strong><svg viewBox="0 0 320 130" role="img" aria-label="Dibujo de un robot"><rect width="320" height="130" fill="#dff1ee"/><rect x="110" y="22" width="100" height="90" fill="#0b6b62"/><circle cx="140" cy="55" r="10" fill="#fff"/><circle cx="180" cy="55" r="10" fill="#fff"/></svg><p>Los martes, de 17:00 a 18:30.</p><p><u>El programa del curso</u></p></div></div><div class="as-l"></div></div></div>';
  const q = s => el.querySelector(s); q(".as-tit").textContent = C.titulo; q(".as-etq").textContent = C.etiqueta || ""; q(".as-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const mal = S.m === "antes"; el.querySelectorAll(".as-m").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === S.m));
    q(".as-narr").innerHTML = md(S.s === null ? (mal ? "A la vista, una página normal. Pulsa cada sitio para ver **qué más ha llegado** a tu ordenador." : "Se ve exactamente igual. Pulsa y compara.") : (mal ? MAL : BIEN)[S.s]);
    q(".as-l").innerHTML = GRUPOS.map(([t, ks], i) => { const L = D[S.m].filter(x => ks.includes(x.que)).map(x => (x.que === "cartel" ? "Falta " : x.que === "servidor" ? "Dice: " : "") + x.dice.replace(/: (de dónde|que no|qué se).*/, "").replace(/^\/(fotos|documentos)\//, "").replace(/^robot.jpg: |^programa.pdf: /, "").replace("Title = ", "Título: ").replace("Author = ", "Autor: ")); return '<button type="button" data-i="' + i + '" aria-pressed="' + (S.s === i) + '" class="' + (S.v[i] ? (mal ? "mal" : "ok") : "") + '"><b>' + t + "</b><span>" + (!S.v[i] ? "¿?" : L.length ? L.map(x => "<i>" + esc(x) + "</i>").join("") : i === 5 ? "No falta nada" : "Nada") + "</span></button>"; }).join("");
    el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { S.s = +b.dataset.i; S.v[S.s] = 1; pinta(); el.querySelector('[data-i="' + S.s + '"]').focus({ preventScroll: true }); });
  }
  el.querySelectorAll(".as-m").forEach(b => b.onclick = () => { S.m = b.dataset.m; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/propia.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
