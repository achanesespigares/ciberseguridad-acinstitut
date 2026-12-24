// mezcla.mjs · Cerrar y abrir un dibujo sumando una llave (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Los dibujos y las llaves están aquí escritos.
const ESTILOS = `
.me{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.me *{ box-sizing:border-box; } .me p{ margin:0; }
.me-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .me-tit{ font:700 18px/1.2 var(--titulo); } .me-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.me-idea{ color:var(--sub); max-width:72ch; } .me code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.me-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.me-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .me-b:hover{ background:var(--suave); } .me button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.me-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .me-b.prim:hover{ background:var(--oscuro); } .me-b:disabled{ opacity:.35; cursor:default; } .me-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .me-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.me-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .me-narr{ min-height:7.8em; } }
.me:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .me:fullscreen .me-tit{ font-size:26px; }
.me-l{ display:grid; grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr); gap:8px; align-items:center; } .me-l > b{ font:700 22px var(--titulo); padding-top:22px; } .me-p{ margin:0; text-align:center; } .me-p span{ font:600 13px/1.25 var(--titulo); display:flex; align-items:end; justify-content:center; min-height:calc(2.5em + 6px); padding-bottom:5px; } .me-g{ display:grid; grid-template-columns:repeat(16,1fr); border:2px solid var(--tinta); } .me-g i{ aspect-ratio:1; background:#fff; } .me-g i.u{ background:var(--tinta); } .me-g.fin i.u{ background:var(--acento); } .me-g.bien i.u{ background:var(--verde); }
.me-regla{ font:500 14px/1.5 var(--mono); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), CASA = ["................", "................", "................", "................", "................", ".....##.........", "....####........", "...######.......", "..########......", ".##########.....", "..#......#......", "..#.##...#......", "..#.##.#.#......", "..#....#.#......", "..########......", "................"], CORAZON = ["................", ".........##.##..", "........#######.", "........#######.", "........#######.", ".........#####..", "..........###...", "...........#....", "................", "................", "................", "................", "................", "................", "................", "................"];
const lee = d => d.join("").split("").map(c => c === "#" ? 1 : 0), azar = s => { let x = s; return Array.from({ length: 256 }, () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) & 1 << 16 ? 1 : 0; }); };
export const suma = (a, b) => a.map((v, i) => v ^ b[i]); export const M1 = lee(CASA), M2 = lee(CORAZON), K1 = azar(20261224), K2 = azar(777);
const C1 = suma(M1, K1), C2 = suma(M2, K1);
const PASOS = [["Cerrar", [M1, "El dibujo"], [K1, "La llave, sorteada"], [C1, "Lo que se manda"], "", "Donde la llave tiene un cuadro negro, el dibujo **cambia de color**. Lo que sale no se parece a nada."], ["Abrir", [C1, "Lo que ha llegado"], [K1, "La misma llave"], [suma(C1, K1), "¡El dibujo!"], "bien", "La misma llave cambia los mismos cuadros **otra vez**, y todo vuelve a su sitio."], ["Abrir con otra llave", [C1, "Lo que ha llegado"], [K2, "Otra llave"], [suma(C1, K2), "Nada"], "fin", "Con otra llave sale otro ruido. Y no hay nada que diga si te has acercado."], ["Usar la llave dos veces", [C1, "Un mensaje cerrado"], [C2, "Otro, con la misma llave"], [suma(C1, C2), "Sin llave ninguna…"], "fin", "Alguien junta los dos mensajes cerrados, y la llave **se borra sola**. Se ven los dos dibujos a la vez: una casa y un corazón. Por eso una llave de estas se usa **una vez**."]];
function render({ model, el }) {
  const T = model.get("titulo"), S = MEMO.get(T) || { k: 0 }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="me"><div class="me-cab"><span class="me-tit"></span><span class="me-etq"></span></div><p class="me-idea"></p><div class="me-fila">' + PASOS.map(p => '<button type="button" class="me-b">' + p[0] + "</button>").join("") + '</div><p class="me-narr" aria-live="polite"></p><div class="me-l"></div></div>';
  const q = s => el.querySelector(s); q(".me-tit").textContent = T; q(".me-etq").textContent = model.get("etiqueta") || ""; q(".me-idea").innerHTML = md(model.get("idea") || "");
  const caja = ([d, t], c) => '<figure class="me-p"><span>' + t + '</span><div class="me-g ' + c + '" role="img" aria-label="' + t + '">' + d.map(v => v ? '<i class="u"></i>' : "<i></i>").join("") + "</div></figure>";
  function pinta() { const p = PASOS[S.k]; el.querySelectorAll(".me-b").forEach((b, i) => b.setAttribute("aria-pressed", i === S.k)); q(".me-narr").innerHTML = md(p[5]); q(".me-l").innerHTML = caja(p[1], "") + "<b>+</b>" + caja(p[2], "") + "<b>=</b>" + caja(p[3], p[4]); }
  el.querySelectorAll(".me-b").forEach((b, i) => b.onclick = () => { S.k = i; pinta(); }); pinta();
}
export default { render };
