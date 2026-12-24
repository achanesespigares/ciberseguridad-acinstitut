// plazo.mjs · Las 72 horas, con el centro abierto y cerrado (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// No se conecta a nada.
const ESTILOS = `
.rl{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.rl *{ box-sizing:border-box; } .rl p{ margin:0; }
.rl-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .rl-tit{ font:700 18px/1.2 var(--titulo); } .rl-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.rl-idea{ color:var(--sub); max-width:72ch; } .rl code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.rl-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.rl-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .rl-b:hover{ background:var(--suave); } .rl button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.rl-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .rl-b.prim:hover{ background:var(--oscuro); } .rl-b:disabled{ opacity:.35; cursor:default; } .rl-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .rl-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.rl-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .rl-narr{ min-height:7.8em; } }
.rl:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .rl:fullscreen .rl-tit{ font-size:26px; }
.rl-g{ display:grid; gap:10px; } .rl-r{ display:grid; grid-template-columns:repeat(24,minmax(0,1fr)); gap:3px; } .rl-r > span{ grid-column:1/-1; font:600 13px/1.3 var(--titulo); } .rl-r i{ height:34px; background:var(--fondo); border:1px solid var(--fila); font:500 11px/32px var(--mono); font-style:normal; text-align:center; color:var(--banda); } .rl-r i.ab{ background:var(--verde); border-color:var(--verde); color:#fff; } @container (max-width:560px){ .rl-r{ grid-template-columns:repeat(12,minmax(0,1fr)); } .rl .rl-narr{ min-height:9.4em; } }
.rl-v{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; } .rl-v div{ border:2px solid var(--tinta); text-align:center; padding:9px 6px; font:600 13px/1.35 var(--titulo); min-height:84px; } .rl-v strong{ display:block; font:700 21px/1.35 var(--titulo); } .rl-v .ab strong{ color:var(--verde); } @container (max-width:560px){ .rl-v strong{ font-size:16px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"], ABRE = 8, CIERRA = 17;
export const CASOS = [[0, 8], [2, 12], [4, 17], [5, 10]];
export function horas(dia, h, n = 72) { return Array.from({ length: n }, (_, i) => { const t = dia * 24 + h + i, d = Math.floor(t / 24) % 7, k = t % 24; return { d, h: k, abierto: d < 5 && k >= ABRE && k < CIERRA }; }); }
const DICE = ["Si te enteras un lunes, tienes tres jornadas enteras.", "Quedan el resto del miércoles, el jueves y el viernes. El plazo acaba **en sábado**, con el centro cerrado.", "Te enteras el viernes al cerrar. El reloj **no descansa el fin de semana**: el lunes al cerrar se acaba.", "Alguien lo ve un sábado en su casa. Si no sabe a quién llamar, el lunes a primera hora ya se ha ido **más de la mitad**."];
function render({ model, el }) {
  const C = { titulo: model.get("titulo") || "", etiqueta: model.get("etiqueta") || "", idea: model.get("idea") || "" }, S = MEMO.get(C.titulo) || { k: 0 }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="rl"><div class="rl-cab"><span class="rl-tit"></span><span class="rl-etq"></span></div><p class="rl-idea"></p><div class="rl-fila">' + CASOS.map(([d, h]) => '<button type="button" class="rl-b">' + DIAS[d][0].toUpperCase() + DIAS[d].slice(1) + ", " + h + ":00</button>").join("") + '</div><p class="rl-narr" aria-live="polite"></p><div class="rl-v"></div><div class="rl-g"></div></div>';
  const q = s => el.querySelector(s); q(".rl-tit").textContent = C.titulo; q(".rl-etq").textContent = C.etiqueta; q(".rl-idea").innerHTML = md(C.idea);
  function pinta() {
    const [d, h] = CASOS[S.k], H = horas(d, h), n = H.filter(x => x.abierto).length; el.querySelectorAll(".rl-b").forEach((b, i) => b.setAttribute("aria-pressed", i === S.k)); q(".rl-narr").innerHTML = md(DICE[S.k]);
    q(".rl-v").innerHTML = "<div>El plazo<strong>72 horas</strong></div><div>Se acaba el<strong>" + DIAS[(d + 3) % 7] + ", " + h + ':00</strong></div><div class="ab">Con el centro abierto<strong>' + n + " horas</strong></div>";
    q(".rl-g").innerHTML = [0, 1, 2].map(k => '<div class="rl-r"><span>' + (k ? "De la hora " + (k * 24 + 1) + " a la " + (k * 24 + 24) : "Las primeras 24 horas") + "</span>" + H.slice(k * 24, k * 24 + 24).map(x => '<i class="' + (x.abierto ? "ab" : "") + '" title="' + DIAS[x.d] + ", " + x.h + ':00">' + x.h + "</i>").join("") + "</div>").join("");
  }
  el.querySelectorAll(".rl-b").forEach((b, i) => b.onclick = () => { S.k = i; pinta(); }); pinta();
}
export default { render };
