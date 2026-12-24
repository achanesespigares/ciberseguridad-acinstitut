// direccion.mjs · ¿De quién es esta dirección? (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","casos":[{"url","opciones":[…],"es":"la buena","porque"}]}. Todas las direcciones acaban en .example, que está reservado para ejemplos.
const ESTILOS = `
.di{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.di *{ box-sizing:border-box; } .di p{ margin:0; }
.di-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .di-tit{ font:700 18px/1.2 var(--titulo); } .di-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.di-idea{ color:var(--sub); max-width:72ch; } .di code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.di-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.di-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .di-b:hover{ background:var(--suave); } .di button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.di-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .di-b.prim:hover{ background:var(--oscuro); } .di-b:disabled{ opacity:.35; cursor:default; } .di-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .di-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.di-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .di-narr{ min-height:7.8em; } }
.di:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .di:fullscreen .di-tit{ font-size:26px; }
.di-u{ border:2px solid var(--tinta); padding:18px 14px; font:600 clamp(15px,4.4cqw,21px)/1.6 var(--mono); overflow-wrap:anywhere; background:var(--fondo); } .di-u .gr{ color:var(--banda); font-weight:400; } .di-u mark{ background:var(--acento); color:#fff; padding:3px 6px; border-radius:4px; } .di-u .su{ color:var(--tinta); font-weight:400; }
.di-ops{ display:flex; gap:8px; flex-wrap:wrap; } .di-ops .di-b{ font-family:var(--mono); } .di-ops .bien{ background:var(--verde); border-color:var(--verde); color:#fff; opacity:1; } .di-ops .mal{ border-color:var(--acento); color:var(--acento); text-decoration:line-through; opacity:1; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map();
// Quién manda en una dirección: las dos últimas piezas del nombre, justo antes de la primera barra. Lo dice el navegador (URL), no este dibujo
export const parte = u => { const h = new URL(u).hostname, p = h.split("."); return { host: h, duenyo: p.slice(-2).join("."), sub: p.slice(0, -2).join(".") }; };
function render({ model, el }) {
  const T = model.get("titulo") || "", K = model.get("casos") || [], S = MEMO.get(T) || { i: 0, d: {} }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="di"><div class="di-cab"><span class="di-tit"></span><span class="di-etq"></span></div><p class="di-idea"></p><div class="di-u"></div><p><b>¿De quién es esta página?</b></p><div class="di-ops"></div><p class="di-narr" aria-live="polite"></p><div class="di-fila"><button type="button" class="di-b di-atras" aria-label="Anterior">◀</button><button type="button" class="di-b prim di-sigue">Siguiente ▶</button><span class="di-cuenta"></span></div></div>';
  const q = s => el.querySelector(s); q(".di-tit").textContent = T; q(".di-etq").textContent = model.get("etiqueta") || ""; q(".di-idea").innerHTML = md(model.get("idea") || "");
  function pinta() {
    const c = K[S.i], d = S.d[S.i], ya = d !== undefined, bien = c.opciones.indexOf(c.es);
    if (ya) { const m = c.url.match(/^(https:\/\/)([^/]*@)?([^/]+)(.*)$/), p = m[3].split("."), du = p.slice(-2).join("."), su = p.slice(0, -2).join("."); q(".di-u").innerHTML = '<span class="gr">' + esc(m[1] + (m[2] || "")) + '</span><span class="su">' + esc(su ? su + "." : "") + "</span><mark>" + esc(du) + '</mark><span class="gr">' + esc(m[4]) + "</span>"; }
    else q(".di-u").textContent = c.url;
    q(".di-ops").innerHTML = c.opciones.map((o, i) => '<button type="button" class="di-b' + (ya && i === bien ? " bien" : ya && i === d ? " mal" : "") + '" data-o="' + i + '"' + (ya ? " disabled" : "") + ">" + esc(o) + "</button>").join("");
    q(".di-narr").innerHTML = ya ? "<b>" + (d === bien ? "Sí." : "No.") + "</b> " + md(c.porque) : "Busca la primera barra después de `https://`. Desde ahí, lee hacia atrás.".replace(/`(.+?)`/, "<code>$1</code>");
    q(".di-ops").querySelectorAll("[data-o]").forEach(b => b.onclick = () => { S.d[S.i] = +b.dataset.o; pinta(); q(".di-sigue").disabled || q(".di-sigue").focus({ preventScroll: true }); });
    q(".di-cuenta").textContent = (S.i + 1) + " de " + K.length; q(".di-atras").disabled = S.i === 0; q(".di-sigue").disabled = S.i === K.length - 1;
  }
  q(".di-sigue").onclick = () => { S.i++; pinta(); }; q(".di-atras").onclick = () => { S.i--; pinta(); }; pinta();
}
export default { render };
