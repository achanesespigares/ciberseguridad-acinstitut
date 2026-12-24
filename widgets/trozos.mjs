// trozos.mjs · Una foto cortada en trozos que viajan por su cuenta (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Los caminos y el trozo que se pierde están escritos aquí. No se conecta a nada.
const ESTILOS = `
.tr{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.tr *{ box-sizing:border-box; } .tr p{ margin:0; }
.tr-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .tr-tit{ font:700 18px/1.2 var(--titulo); } .tr-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.tr-idea{ color:var(--sub); max-width:72ch; } .tr code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.tr-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.tr-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .tr-b:hover{ background:var(--suave); } .tr button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.tr-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .tr-b.prim:hover{ background:var(--oscuro); } .tr-b:disabled{ opacity:.35; cursor:default; } .tr-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .tr-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.tr-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .tr-narr{ min-height:7.8em; } }
.tr:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .tr:fullscreen .tr-tit{ font-size:26px; }
.tr-r{ display:grid; gap:8px; } .tr-v{ display:grid; grid-template-columns:6.6em minmax(0,1fr); gap:10px; align-items:center; font:600 13px/1.3 var(--titulo); } .tr-c{ height:40px; background:var(--fondo); border-radius:20px; position:relative; } .tr-c span{ position:absolute; top:5px; width:30px; height:30px; border-radius:6px; background:var(--tinta); color:#fff; font:600 13px/30px var(--mono); text-align:center; transform:translateX(-50%); } .tr-c span.per{ background:var(--acento); } @container (max-width:560px){ .tr-v{ grid-template-columns:4.7em minmax(0,1fr); font-size:12px; } .tr-c span{ width:25px; height:25px; line-height:25px; top:7.5px; font-size:12px; } }
.tr-f{ display:grid; grid-template-columns:repeat(4,1fr); border:2px solid var(--tinta); max-width:380px; width:100%; margin:0 auto; } .tr-t{ aspect-ratio:1; display:grid; grid-template-columns:repeat(4,1fr); position:relative; border:.5px dashed var(--fila); } .tr-t i{ background:#fff; } .tr-t.ok i{ background:var(--suave); } .tr-t.ok i.u{ background:var(--acento); } .tr-t b{ grid-column:1/-1; place-self:center; font:600 18px var(--mono); color:var(--filete); } .tr-t.pide{ background:#F3E3E7; } .tr-t.pide b{ color:var(--acento); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), FOTO = ["................", "...........##...", ".....##...####..", "....####...##...", "...######.......", "..########......", ".##########.....", "############....", "..#......#...##.", "..#.##.#.#..####", "..#.##.#.#...##.", "################"], CAMINOS = [["Por Madrid", 1], ["Por París", 2], ["Por Lisboa", 3]];
// Cada trozo: cuándo sale, por dónde va, y si se pierde. El 5 se pierde y se vuelve a mandar
export const SALE = Array.from({ length: 12 }, (_, i) => ({ n: i + 1, t: i >> 1, c: [0, 2, 1, 0, 1, 2, 0, 1, 2, 0, 2, 0][i], pierde: i === 4 })).concat({ n: 5, t: 9, c: 0 });
export const estado = k => ({ via: SALE.filter(x => k > x.t && k <= x.t + CAMINOS[x.c][1] && !(x.pierde && k > x.t + 1)), han: SALE.filter(x => !x.pierde && k > x.t + CAMINOS[x.c][1]).sort((a, b) => a.t + CAMINOS[a.c][1] - b.t - CAMINOS[b.c][1]).map(x => x.n) });
const FIN = 11;
function render({ model, el }) {
  const T = model.get("titulo"), S = MEMO.get(T) || { k: 0 }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="tr"><div class="tr-cab"><span class="tr-tit"></span><span class="tr-etq"></span></div><p class="tr-idea"></p><div class="tr-fila"><button type="button" class="tr-b tr-atras" aria-label="Paso anterior">◀</button><button type="button" class="tr-b prim tr-sigue">Paso ▶</button><button type="button" class="tr-b tr-cero">Empezar de nuevo</button></div><p class="tr-narr" aria-live="polite"></p><div class="tr-r"></div><div class="tr-f"></div></div>';
  const q = s => el.querySelector(s); q(".tr-tit").textContent = T; q(".tr-etq").textContent = model.get("etiqueta") || ""; q(".tr-idea").innerHTML = md(model.get("idea") || "");
  function pinta() {
    const k = S.k, E = estado(k), n = E.han.length, u = E.han[n - 1];
    q(".tr-r").innerHTML = CAMINOS.map(([t, d], c) => '<div class="tr-v"><span>' + t + '</span><div class="tr-c">' + E.via.filter(x => x.c === c).map(x => { const p = (k - x.t - .5) / d; return '<span class="' + (x.pierde ? "per" : "") + '" style="left:' + (6 + 88 * p) + '%">' + x.n + "</span>"; }).join("") + "</div></div>").join("");
    q(".tr-f").innerHTML = Array.from({ length: 12 }, (_, i) => { const ok = E.han.includes(i + 1), f = i >> 2, c = i % 4; return '<div class="tr-t' + (ok ? " ok" : k >= 9 ? " pide" : "") + '">' + (ok ? Array.from({ length: 16 }, (_, j) => FOTO[4 * f + (j >> 2)][4 * c + j % 4] === "#" ? '<i class="u"></i>' : "<i></i>").join("") : "<b>" + (i + 1) + "</b>") + "</div>"; }).join("");
    q(".tr-narr").innerHTML = md(!k ? "La foto se ha cortado en **12 trozos**, y cada uno lleva su número. Sale el primero cuando pulses." : k === FIN ? "Completa. Han llegado en este orden: " + E.han.join(", ") + ". **Los números** han permitido ponerlos en su sitio." : k === 10 ? "Se lo mandan otra vez. Ahora va por Madrid." : k >= 9 ? "Falta el **5**. Quien recibe lo nota porque hay un hueco, y lo vuelve a pedir." : k === 3 ? "En rojo, el 5: ese **se va a perder** por el camino. Nadie avisa todavía." : n ? (n === 1 ? "Ha llegado " : "Han llegado ") + n + " de 12" + (E.han.some((x, i) => i && x < E.han[i - 1]) ? ", y **desordenados**: el último ha sido el " + u + "." : ".") : "Cada trozo va por su cuenta. No todos cogen el mismo camino.");
    q(".tr-atras").disabled = !k; q(".tr-sigue").disabled = k === FIN;
  }
  q(".tr-sigue").onclick = () => { S.k++; pinta(); }; q(".tr-atras").onclick = () => { S.k--; pinta(); }; q(".tr-cero").onclick = () => { S.k = 0; pinta(); }; pinta();
}
export default { render };
