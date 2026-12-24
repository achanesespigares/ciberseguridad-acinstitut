// cedazo.mjs · Mil funciones y un revisor: cuántos avisos son de verdad (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Las proporciones son supuestos. No se conecta a nada.
const ESTILOS = `
.cz{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.cz *{ box-sizing:border-box; } .cz p{ margin:0; }
.cz-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .cz-tit{ font:700 18px/1.2 var(--titulo); } .cz-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.cz-idea{ color:var(--sub); max-width:72ch; } .cz code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.cz-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.cz-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .cz-b:hover{ background:var(--suave); } .cz button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.cz-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .cz-b.prim:hover{ background:var(--oscuro); } .cz-b:disabled{ opacity:.35; cursor:default; } .cz-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .cz-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.cz-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .cz-narr{ min-height:7.8em; } }
.cz:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .cz:fullscreen .cz-tit{ font-size:26px; }
.cz-g{ display:grid; gap:10px; } .cz-g > div{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; } .cz-g > div > span{ font:600 13px/1.3 var(--titulo); width:15em; } @container (max-width:560px){ .cz-g > div > span{ width:100%; } .cz .cz-narr{ min-height:9.4em; } }
.cz canvas{ width:100%; height:auto; display:block; border:1px solid var(--fila); } .cz-l{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; } .cz-l div{ border:2px solid var(--fila); padding:8px 6px; text-align:center; font:600 12.5px/1.3 var(--titulo); min-height:80px; } .cz-l strong{ display:block; font:700 20px/1.35 var(--titulo); } .cz-l .v{ border-color:var(--acento); background:var(--acento); color:#fff; } .cz-l .f{ border-color:var(--acento); background:#F0D9DF; } .cz-l .e{ border-color:var(--tinta); background:var(--tinta); color:#fff; } @container (max-width:560px){ .cz-l{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), RAROS = [1, 5, 20], FALSAS = [10, 2];
export function criba(raro, falsa, caza = 90) { const malas = raro * 10, v = Math.round(malas * caza / 100), f = Math.round((1000 - malas) * falsa / 100); return { malas, v, e: malas - v, f, ppv: Math.round(100 * v / (v + f)) }; }
function render({ model, el }) {
  const C = { titulo: model.get("titulo") || "", etiqueta: model.get("etiqueta") || "", idea: model.get("idea") || "" }, S = MEMO.get(C.titulo) || { r: 0, f: 0 }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="cz"><div class="cz-cab"><span class="cz-tit"></span><span class="cz-etq"></span></div><p class="cz-idea"></p><div class="cz-g"><div><span>Funciones con fallo</span>' + RAROS.map((r, i) => '<button type="button" class="cz-b" data-r="' + i + '">' + r + " de cada 100</button>").join("") + "</div><div><span>Falsas alarmas entre las sanas</span>" + FALSAS.map((f, i) => '<button type="button" class="cz-b" data-f="' + i + '">' + f + " de cada 100</button>").join("") + '</div></div><p class="cz-narr" aria-live="polite"></p><canvas width="1200" height="480" role="img" aria-label="Mil cuadros, uno por función"></canvas><div class="cz-l"></div></div>';
  const q = s => el.querySelector(s); q(".cz-tit").textContent = C.titulo; q(".cz-etq").textContent = C.etiqueta; q(".cz-idea").innerHTML = md(C.idea);
  function pinta() {
    const c = criba(RAROS[S.r], FALSAS[S.f]); el.querySelectorAll("[data-r]").forEach((b, i) => b.setAttribute("aria-pressed", i === S.r)); el.querySelectorAll("[data-f]").forEach((b, i) => b.setAttribute("aria-pressed", i === S.f));
    q(".cz-narr").innerHTML = md("Avisa **" + (c.v + c.f) + "** veces, y acierta en " + c.v + ". De cada 100 avisos, **" + c.ppv + (c.ppv === 1 ? "** es de verdad. " : "** son de verdad. ") + (c.ppv < 20 ? "Y eso que caza 9 de cada 10 fallos." : c.ppv < 50 ? "Más de la mitad siguen siendo falsas alarmas." : "Aquí ya compensa creerle, y aun así hay que mirar."));
    const x = q("canvas").getContext("2d"); x.clearRect(0, 0, 1200, 480); for (let i = 0; i < 1000; i++) { const m = i < c.malas, col = i < c.v ? "#7A1F36" : m ? "#111" : i < c.malas + c.f ? "#E3B9C4" : "#EDEDED"; x.fillStyle = col; x.fillRect((i % 50) * 24 + 2, Math.floor(i / 50) * 24 + 2, 20, 20); }
    q(".cz-l").innerHTML = '<div class="v">Avisa, y es un fallo<strong>' + c.v + '</strong></div><div class="f">Falsa alarma<strong>' + c.f + '</strong></div><div class="e">Se le escapa<strong>' + c.e + "</strong></div><div>Calla, y está bien<strong>" + (1000 - c.malas - c.f) + "</strong></div>";
  }
  el.querySelectorAll("[data-r]").forEach((b, i) => b.onclick = () => { S.r = i; pinta(); }); el.querySelectorAll("[data-f]").forEach((b, i) => b.onclick = () => { S.f = i; pinta(); }); pinta();
}
export default { render };
